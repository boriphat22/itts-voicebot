import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createMemoryRepo } from '../src/lib/repo.js';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/lib/config.js';
import { pushToLine } from '../src/lib/pipeline.js';

const noLine = { configured: false, async pushText() { throw new Error('ไม่ควรเรียก'); } };

async function start(config = {}) {
  const repo = createMemoryRepo({
    customers: [{ id: 'c1', phone: '+66999999901', name: 'คุณสมชาย ใจดี', company: 'สมาชิก 123456', note: 'แต้มคงเหลือ 1,250 แต้ม หมดอายุ 31 มี.ค. 2570' }],
    settings: {
      'sales-product:p1': { id: 'p1', name: 'แก๊สโซฮอล์ 95', category: 'ราคาน้ำมันวันนี้', description: 'ลิตรละ 35.05 บาท', enabled: true },
      'sales-product:p2': { id: 'p2', name: 'ปิดไว้', category: 'ราคาน้ำมันวันนี้', description: 'ไม่ควรเห็น', enabled: false },
      'sales-product:p3': { id: 'p3', name: 'ดีเซล B7', category: 'ราคาน้ำมันวันนี้', description: 'ลิตรละ 31.94 บาท', enabled: true },
      'sales-product:p4': { id: 'p4', name: 'E20', category: 'ราคาน้ำมันวันนี้', description: 'ลิตรละ 32.94 บาท', enabled: true },
      'sales-product:p5': { id: 'p5', name: 'แลกแต้มเป็นส่วนลด', category: 'แต้มสะสม', description: 'ทุก 100 แต้ม แลกส่วนลดได้ 10 บาท', enabled: true },
    },
  });
  const app = createApp({ config: { ...loadConfig({}), voicebotApiKey: 'vb', ...config }, repo, line: noLine });
  const server = await new Promise((r) => { const s = app.listen(0, () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const call = async (name, args) => {
    const res = await fetch(`${base}/api/mcp`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': 'vb' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }),
    });
    const body = await res.json();
    return JSON.parse(body.result.content[0].text);
  };
  return { server, repo, call, base };
}

test('MCP มี 4 เครื่องมือของ ITTS', async () => {
  const { server, base } = await start();
  const res = await fetch(`${base}/api/mcp`, {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': 'vb' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
  });
  const names = (await res.json()).result.tools.map((t) => t.name);
  assert.deepEqual(names, ['start_call', 'find_member', 'get_fuel_price', 'request_email']);
  server.close();
});

test('start_call รู้จักสมาชิกจากเบอร์ และส่งเฉพาะข้อมูลที่เปิดใช้', async () => {
  const { server, call } = await start();
  const data = await call('start_call', { phone: '099-999-9901' });
  assert.equal(data.member.name, 'คุณสมชาย ใจดี');
  assert.match(data.member.note, /1,250/);
  assert.deepEqual(data.info.map((i) => i.name).sort(), ['E20', 'ดีเซล B7', 'แก๊สโซฮอล์ 95', 'แลกแต้มเป็นส่วนลด'].sort());
  assert.ok(data.fuel_prices.includes('ดีเซล B7 ลิตรละ 31 บาท 94 สตางค์ต่อลิตร'));
  const unknown = await call('start_call', { phone: '0811112222' });
  assert.equal(unknown.member, null);
  server.close();
});

test('find_member หาจากเลขสมาชิก', async () => {
  const { server, call } = await start();
  assert.equal((await call('find_member', { member_id: '123 456' })).member.name, 'คุณสมชาย ใจดี');
  assert.equal((await call('find_member', { member_id: '999999' })).found, false);
  server.close();
});

test('request_email ตรวจอีเมล บันทึกคำขอ และส่งผ่าน Resend เมื่อมีคีย์', async () => {
  const { server, call, repo } = await start();
  assert.equal((await call('request_email', { email: 'ไม่ใช่อีเมล', topic: 'โปร' })).ok, false);
  const ok = await call('request_email', { email: 'Demo@Example.com', topic: 'โปรโมชันสมาชิก', phone: '0999999901' });
  assert.equal(ok.ok, true);
  assert.equal(ok.sent, false);
  const saved = await repo.listSettings('email-request:');
  assert.equal(saved.length, 1);
  assert.equal(Object.values(saved[0]).find((v) => v?.email)?.email ?? saved[0].value?.email, 'demo@example.com');
  server.close();
});

test('ไม่ได้ตั้ง LINE: สรุปเสร็จถือว่าบันทึกสำเร็จ (stage sent)', async () => {
  const repo = createMemoryRepo({});
  const c = await repo.createCall({ caller_phone: '+66999999901', stage: 'summarized', summary: 'ทดสอบ' });
  const done = await pushToLine(repo, noLine, c.id);
  assert.equal(done.stage, 'sent');
  assert.equal(done.line_error, null);
});

test('get_fuel_price ตอบราคาทีละชนิดจากข้อมูลในเว็บ', async () => {
  const { server, call } = await start();
  const b7 = await call('get_fuel_price', { fuel: 'บีเจ็ด' });
  assert.equal(b7.found, true);
  assert.equal(b7.name, 'ดีเซล B7');
  assert.equal(b7.price, 31.94);
  assert.equal((await call('get_fuel_price', { fuel: 'อีกยี่สิบ' })).price, 32.94);
  assert.equal((await call('get_fuel_price', { fuel: 'เก้าห้า' })).price, 35.05);
  const off = await call('get_fuel_price', { fuel: 'ปิดไว้' });
  assert.equal(off.found, false);
  assert.ok(!off.available.includes('ปิดไว้'));
  server.close();
});
