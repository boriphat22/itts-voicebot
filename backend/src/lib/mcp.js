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
    info: items.filter(({ enabled }) => enabled).slice(0, 80).map(({ name, category, description }) => ({
      name, category, detail: brief(description, 200),
    })),
    note: 'ตอบแต้มจาก member.note และราคา/ข้อมูลจาก info เท่านั้น ถ้าไม่มีข้อมูลให้บอกว่าจะส่งต่อเจ้าหน้าที่ ห้ามเดาตัวเลข',
  };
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
