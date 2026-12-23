import { randomUUID } from 'node:crypto';
import { normalizePhone } from './phone.js';
import { lookupCaller } from './pipeline.js';
import { getAgentProfile, listProducts } from './sales.js';

// เครื่องมือที่ Voicebot ของ ITTS ใช้ระหว่างสาย
// start_call: ข้อมูลทั้งหมดในครั้งเดียว (โปรไฟล์ สมาชิกจากเบอร์ ข้อมูลที่บอทตอบได้ เช่น ราคาน้ำมันและกติกาแต้ม)
// find_member: หาสมาชิกจากเลขสมาชิก เมื่อโทรจากเบอร์ที่ไม่อยู่ในระบบ
// request_email: บันทึกคำขอส่งข้อมูลทางอีเมล (และส่งจริงถ้าตั้งค่า RESEND_API_KEY + EMAIL_FROM)
export const MCP_TOOLS = [
  {
    name: 'start_call',
    annotations: { readOnlyHint: true },
    description: 'เรียกครั้งเดียวตอนเริ่มสาย ได้คำทักทาย บุคลิก คำสั่งเสริม (profile) ข้อมูลสมาชิกจากเบอร์ (member: ชื่อ เลขสมาชิก แต้มคงเหลือ/วันหมดอายุใน note) สายล่าสุด (last_call) และข้อมูลที่ตอบได้ (info: ราคาน้ำมันวันนี้ กติกาแต้ม เอกสารที่ส่งทางอีเมล) ตอบจากข้อมูลนี้เท่านั้น ห้ามเดา',
    inputSchema: {
      type: 'object',
      properties: { phone: { type: 'string', description: 'callerNumber ของสายนี้ ถ้ามี' } },
    },
  },
  {
    name: 'find_member',
    annotations: { readOnlyHint: true },
    description: 'หาข้อมูลสมาชิกจากเลขสมาชิกที่ลูกค้าบอก ใช้เมื่อ start_call ไม่พบสมาชิกจากเบอร์ ทวนเลขให้ลูกค้ายืนยันก่อนเรียก',
    inputSchema: { type: 'object', properties: { member_id: { type: 'string' } }, required: ['member_id'] },
  },
  {
    name: 'get_fuel_price',
    annotations: { readOnlyHint: true },
    description: 'ดึงราคาน้ำมันวันนี้ของชนิดที่ลูกค้าถาม 1 ชนิดต่อครั้ง เรียกทุกครั้งที่ลูกค้าถามราคา แล้วพูดราคาตาม price ที่ได้เท่านั้น ห้ามใช้ราคาจากความจำ ถ้าลูกค้าถามหลายชนิด ให้เรียกทีละชนิด',
    inputSchema: {
      type: 'object',
      properties: { fuel: { type: 'string', description: 'ชนิดน้ำมันตามที่ลูกค้าพูด เช่น 95, แก๊สโซฮอล์ 91, E20, ดีเซล B7, ดีเซลพรีเมียม' } },
      required: ['fuel'],
    },
  },
  {
    name: 'request_email',
    description: 'บันทึกคำขอให้ส่งข้อมูลเพิ่มเติมทางอีเมล เรียกหลังทวนอีเมลทีละตัวและลูกค้ายืนยันแล้วเท่านั้น topic คือเรื่องที่ลูกค้าขอ เช่น โปรโมชันสมาชิก',
    inputSchema: {
      type: 'object',
      properties: { email: { type: 'string' }, topic: { type: 'string' }, phone: { type: 'string' } },
      required: ['email', 'topic'],
    },
  },
];

const filledLines = (text) => String(text || '').split('\n').filter((line) => line.trim() && !/[:：]\s*$/.test(line)).join('\n');
const botProfile = ({ greeting = '', persona = '', instructions = '' } = {}) => ({ greeting, persona, instructions: filledLines(instructions) });
const brief = (value, max) => (typeof value === 'string' && value.length > max ? `${value.slice(0, max - 1)}…` : value || '');
const memberView = (c) => (c ? { name: c.name, member: c.company ?? null, note: c.note ?? null } : null);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function startCall(repo, rawPhone) {
  const phone = rawPhone ? normalizePhone(rawPhone) : null;
  const [profile, items, caller, recent] = await Promise.all([
    getAgentProfile(repo),
    listProducts(repo),
    phone ? lookupCaller(repo, phone) : null,
    phone ? repo.listCallsByPhone(phone, 1) : [],
  ]);
  const last = recent?.[0];
  return {
    profile: botProfile(profile),
    member: memberView(caller?.customer),
    last_call: last ? { started_at: last.started_at, topic: last.topic ?? null, summary: brief(last.summary, 300) } : null,
    fuel_prices: items.filter(({ enabled, category }) => enabled && category === FUEL_CATEGORY)
      .map(({ name, description }) => `${name} ลิตรละ ${bahtWords(priceNumber(description)) ?? description}`),
    info: items.filter(({ enabled }) => enabled).slice(0, 80).map(({ name, category, description }) => ({
      name, category, detail: brief(description, 200),
    })),
    note: 'ตอบแต้มจาก member.note และราคา/ข้อมูลจาก info เท่านั้น ถ้าไม่มีข้อมูลให้บอกว่าจะส่งต่อเจ้าหน้าที่ ห้ามเดาตัวเลข ราคาน้ำมันให้พูดตามประโยคใน fuel_prices ทีละชนิดแบบคำต่อคำ ห้ามเปลี่ยนตัวเลข (ถ้ามีเครื่องมือ get_fuel_price ให้เรียกทุกครั้งที่ลูกค้าถามราคา)',
  };
}

// ---------- ราคาน้ำมันทีละชนิด (กันบอทจำราคาสลับกัน) ----------
const FUEL_CATEGORY = 'ราคาน้ำมันวันนี้';
const THAI_DIGITS = { 'ศูนย์': '0', 'หนึ่ง': '1', 'สอง': '2', 'สาม': '3', 'สี่': '4', 'ห้า': '5', 'หก': '6', 'เจ็ด': '7', 'แปด': '8', 'เก้า': '9' };
function fuelKey(text) {
  let s = String(text || '').toLowerCase();
  s = s.replace(/ยี่สิบ/g, '20').replace(/สิบ/g, '10');
  for (const [word, digit] of Object.entries(THAI_DIGITS)) s = s.split(word).join(digit);
  s = s.replace(/อี\s*(?=\d)/g, 'e').replace(/บี\s*(?=\d)/g, 'b').replace(/อีก\s*(?=20)/g, 'e');
  s = s.replace(/แก๊ส|แกส|โซฮอล์|โซฮอล|ซูฮอล|สุหงส์|น้ำมัน|ราคา|ลิตร|ดีเซล|diesel|gasohol|ชนิด|\s+/g, (m) => (/ดีเซล|diesel/.test(m) ? 'diesel' : ''));
  if (/diesel/.test(s) && /พรีเมียม|premium/.test(s)) return 'dieselpremium';
  if (/b7|b\s*7/.test(s)) return 'dieselb7';
  return s;
}
function priceNumber(detail) {
  const m = /(\d+(?:\.\d+)?)/.exec(String(detail || '').replace(/,/g, ''));
  return m ? Number(m[1]) : null;
}
function bahtWords(value) {
  if (value == null) return null;
  const [baht, satang = '00'] = value.toFixed(2).split('.');
  return Number(satang) ? `${Number(baht)} บาท ${Number(satang)} สตางค์ต่อลิตร` : `${Number(baht)} บาทต่อลิตร`;
}
export async function getFuelPrice(repo, fuel) {
  const items = (await listProducts(repo)).filter(({ enabled, category }) => enabled && category === FUEL_CATEGORY);
  const want = fuelKey(fuel);
  const scored = items.map((item) => {
    const key = fuelKey(item.name);
    let score = 0;
    if (key === want) score = 3;
    else if (want && (key.includes(want) || want.includes(key))) score = 2;
    // "ดีเซล" เฉย ๆ หมายถึง B7 ไม่ใช่พรีเมียม
    if (want === 'diesel' && key === 'dieselb7') score = Math.max(score, 2.5);
    if ((key === 'dieselpremium') !== (want === 'dieselpremium') && want !== 'diesel' && score < 3) score = Math.min(score, 1);
    return { item, score };
  }).filter(({ score }) => score >= 2).sort((a, b) => b.score - a.score);
  const available = items.map(({ name }) => name);
  if (!scored.length || (scored[1] && scored[1].score === scored[0].score)) {
    return { found: false, asked: fuel, available, say: 'ถามลูกค้าว่าต้องการชนิดไหน โดยบอกชนิดที่มีใน available' };
  }
  const { item } = scored[0];
  const price = priceNumber(item.description);
  return { found: true, name: item.name, price, detail: item.description, say: `${item.name} ลิตรละ ${bahtWords(price) ?? item.description}` };
}

async function findMember(repo, memberId) {
  const id = String(memberId || '').replace(/\D/g, '');
  if (id.length < 4) return { found: false, reason: 'เลขสมาชิกสั้นเกินไป' };
  const customer = await repo.findCustomerByMember(id);
  return customer ? { found: true, member: memberView(customer) } : { found: false };
}

async function sendEmail(config, fetchImpl, { email, topic }) {
  if (!config?.resendApiKey || !config?.emailFrom) return { sent: false, reason: 'ยังไม่ได้ตั้งค่าบริการส่งอีเมล ทีมงานจะส่งให้เอง' };
  const res = await (fetchImpl || fetch)('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${config.resendApiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: config.emailFrom,
      to: [email],
      subject: `ข้อมูลที่คุณขอ: ${topic}`,
      text: `สวัสดีค่ะ\n\nขอบคุณที่ติดต่อศูนย์บริการลูกค้า ตามที่ขอข้อมูลเรื่อง "${topic}" ทางเจ้าหน้าที่จะแนบรายละเอียดให้ในอีเมลนี้หรือติดต่อกลับโดยเร็วค่ะ\n`,
    }),
  });
  return res.ok ? { sent: true } : { sent: false, reason: `ส่งอีเมลไม่สำเร็จ (HTTP ${res.status})` };
}

async function requestEmail(repo, args, { config, fetchImpl }) {
  const email = String(args.email || '').trim().toLowerCase();
  const topic = String(args.topic || '').trim().slice(0, 200);
  if (!EMAIL.test(email)) return { ok: false, reason: 'รูปแบบอีเมลไม่ถูกต้อง ให้ขอลูกค้าสะกดใหม่' };
  if (!topic) return { ok: false, reason: 'ต้องระบุเรื่องที่ลูกค้าขอ' };
  const id = randomUUID();
  const delivery = await sendEmail(config, fetchImpl, { email, topic }).catch((e) => ({ sent: false, reason: e.message }));
  await repo.setSetting(`email-request:${id}`, {
    id, email, topic, phone: args.phone ? normalizePhone(args.phone) : null,
    sent: delivery.sent, reason: delivery.reason ?? null, created_at: new Date().toISOString(),
  });
  return { ok: true, sent: delivery.sent, say: 'แจ้งลูกค้าว่าจะส่งข้อมูลไปที่อีเมลนี้ภายในวันนี้' };
}

async function executeTool(name, args = {}, ctx) {
  if (name === 'start_call') return startCall(ctx.repo, args.phone);
  if (name === 'find_member') return findMember(ctx.repo, args.member_id);
  if (name === 'get_fuel_price') return getFuelPrice(ctx.repo, args.fuel);
  if (name === 'request_email') return requestEmail(ctx.repo, args, ctx);
  throw new Error(`ไม่พบ tool: ${name}`);
}

const rpcOk = (id, result) => ({ jsonrpc: '2.0', id: id ?? null, result });
const rpcError = (id, code, message) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

export async function handleMcpRequest(payload, ctx) {
  if (!payload || typeof payload !== 'object' || payload.jsonrpc !== '2.0' || typeof payload.method !== 'string') {
    return rpcError(payload?.id, -32600, 'Invalid Request');
  }
  const { id, method, params = {} } = payload;
  if (method === 'notifications/initialized' || id === undefined) return null;
  if (method === 'initialize') {
    return rpcOk(id, { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'itts-voicebot-mcp', version: '0.1.0' } });
  }
  if (method === 'tools/list') return rpcOk(id, { tools: MCP_TOOLS });
  if (method === 'tools/call') {
    const toolName = params?.name;
    if (!toolName || !MCP_TOOLS.some((t) => t.name === toolName)) return rpcError(id, -32602, `Unknown tool: ${toolName || ''}`);
    try {
      const data = await executeTool(toolName, params?.arguments || {}, ctx);
      return rpcOk(id, { content: [{ type: 'text', text: JSON.stringify(data) }], isError: false });
    } catch (err) {
      return rpcOk(id, { content: [{ type: 'text', text: err.message || 'เกิดข้อผิดพลาดในการเรียก tool' }], isError: true });
    }
  }
  return rpcError(id, -32601, `Method not found: ${method}`);
}
