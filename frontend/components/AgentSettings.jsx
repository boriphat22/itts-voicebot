'use client';

import { useEffect, useState } from 'react';
import { isDemoMode } from '@/lib/supabase.js';
import { readDemoValue, staffRequest } from '@/lib/staff.js';
import { BrandMark } from '@/components/Brand.jsx';
import { CheckIcon, XIcon } from '@/components/Icons.jsx';

const DEMO_KEY = 'nong-hinon-demo-agent-profile';
const EMPTY_PROFILE = { greeting: '', persona: '', instructions: '', tones: [] };
const DEFAULT_GREETING = 'สวัสดีค่ะ ศูนย์บริการลูกค้า น้องไอติมยินดีให้บริการค่ะ วันนี้ให้ช่วยเรื่องอะไรดีคะ';

const TONES = [
  { id: 'formal', name: 'สุภาพ เป็นทางการ', example: 'เรียกลูกค้าว่า “คุณลูกค้า” ใช้คำลงท้าย “ค่ะ”', text: 'พูดสุภาพแบบพนักงานต้อนรับของบริษัท ใช้คำลงท้าย "ค่ะ" เรียกลูกค้าว่า "คุณลูกค้า" หรือตามชื่อที่ลูกค้าบอก ไม่ใช้ภาษาพูดเล่น' },
  { id: 'warm', name: 'เป็นกันเอง อบอุ่น', example: 'ชวนคุยสบาย ๆ แต่ยังสุภาพ', text: 'พูดเป็นกันเองและอบอุ่นเหมือนพนักงาน Call Center ที่รู้จักลูกค้า ยังสุภาพและใช้คำลงท้าย "ค่ะ" ชมหรือขอบคุณลูกค้าได้ตามจังหวะ' },
  { id: 'brief', name: 'สั้น กระชับ', example: 'ถามทีละเรื่อง ไม่พูดยาว', text: 'พูดสั้นและตรงประเด็น ถามทีละคำถาม ไม่อธิบายยาว เหมาะกับลูกค้าที่รีบ' },
];

// คำตอบสำเร็จรูป: ลูกค้าถามเรื่องไหน ให้ตอบอย่างไร (เก็บใน instructions บรรทัดละข้อ)
const ANSWER_TEMPLATES = [
  { topic: 'เวลาเปิดสาขา', hint: 'เช่น สาขาส่วนใหญ่เปิด 24 ชม. ร้านสะดวกซื้อเปิด 06:00–22:00' },
  { topic: 'วิธีแลกแต้ม', hint: 'เช่น ทุก 100 แต้มแลกส่วนลด 10 บาท แจ้งพนักงานก่อนชำระเงิน' },
  { topic: 'สมัครสมาชิก', hint: 'เช่น สมัครได้ที่ทุกสาขา หรือในแอป ใช้เบอร์โทรเป็นเลขสมาชิก' },
  { topic: 'ขอคุยกับพนักงาน', hint: 'เช่น รับชื่อและเบอร์ไว้ โอนสายให้เจ้าหน้าที่ Call Center' },
  { topic: 'ใบกำกับภาษี', hint: 'เช่น ขอใบกำกับภาษีย้อนหลังได้ 3 เดือน ส่งทางอีเมล' },
];
const ANSWER_LINE = /^ถ้าลูกค้า(?:ถาม)?(?:เรื่อง)?\s*(.+?)\s*[:：]\s*(.*)$/;
const toAnswers = (text) => (text || '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line, i) => {
  const match = ANSWER_LINE.exec(line);
  return { id: `a${i}-${Date.now()}`, topic: match ? match[1] : '', answer: match ? match[2] : line };
});
const fromAnswers = (rows) => rows
  .filter((row) => row.answer.trim() || row.topic.trim())
  .map((row) => (row.topic.trim() ? `ถ้าลูกค้าถามเรื่อง${row.topic.trim()}: ${row.answer.trim()}` : row.answer.trim()))
  .join('\n');
const newId = () => (globalThis.crypto?.randomUUID?.() || `t${Date.now()}`);

const ALWAYS = [
  'ตอบแต้มและราคาน้ำมันจากข้อมูลในระบบเท่านั้น ไม่เดาเอง',
  'ทวนเลขสมาชิกและอีเมลทีละตัวก่อนยืนยัน',
  'โอนสายให้เจ้าหน้าที่ทันทีเมื่อลูกค้าขอคุยกับคน',
];

export default function AgentSettings() {
  const [form, setForm] = useState(null);
  const [savedForm, setSavedForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [toneDraft, setToneDraft] = useState(null);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const ready = (raw) => {
      const profile = { ...EMPTY_PROFILE, ...raw, tones: raw?.tones ?? [] };
      setForm(profile);
      setSavedForm(profile);
      setAnswers(toAnswers(profile.instructions));
    };
    if (isDemoMode) {
      ready(readDemoValue(DEMO_KEY, EMPTY_PROFILE));
      return;
    }
    const controller = new AbortController();
    staffRequest('/api/agent-profile', { signal: controller.signal })
      .then(ready)
      .catch((err) => { if (!controller.signal.aborted) setError(err.message); });
    return () => controller.abort();
  }, []);

  const set = (key, value) => { setSaved(false); setForm((current) => ({ ...current, [key]: value })); };
  const dirty = form && savedForm && (['greeting', 'persona', 'instructions'].some((key) => form[key] !== savedForm[key])
    || JSON.stringify(form.tones) !== JSON.stringify(savedForm.tones));
  const allTones = form ? [...TONES, ...form.tones.map((tone) => ({ ...tone, custom: true }))] : [];
  const activeTone = form && allTones.find((tone) => tone.text.trim() === form.persona.trim());

  function updateAnswers(next) {
    setAnswers(next);
    set('instructions', fromAnswers(next));
  }
  const addAnswer = (topic = '') => updateAnswers([...answers, { id: newId(), topic, answer: '' }]);
  const changeAnswer = (id, patch) => updateAnswers(answers.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  const removeAnswer = (id) => updateAnswers(answers.filter((row) => row.id !== id));
  const usedTopics = new Set(answers.map((row) => row.topic.trim()));
  const filledAnswers = answers.filter((row) => row.topic.trim() && row.answer.trim());

  function saveTone() {
    const name = toneDraft.name.trim();
    const text = toneDraft.text.trim();
    if (!name || !text) return;
    const exists = form.tones.some((tone) => tone.id === toneDraft.id);
    const tones = exists
      ? form.tones.map((tone) => (tone.id === toneDraft.id ? { id: tone.id, name, text } : tone))
      : [...form.tones, { id: newId(), name, text }];
    setSaved(false);
    setForm((current) => ({ ...current, tones, persona: text }));
    setToneDraft(null);
  }

  function deleteTone(tone) {
    if (!window.confirm(`ลบน้ำเสียง "${tone.name}" ใช่ไหม`)) return;
    setSaved(false);
    setForm((current) => ({
      ...current,
      tones: current.tones.filter((item) => item.id !== tone.id),
      persona: current.persona.trim() === tone.text.trim() ? '' : current.persona,
    }));
  }

  function cancelChanges() {
    if (!savedForm || saving) return;
    setForm({ ...savedForm, tones: [...(savedForm.tones || [])] });
    setAnswers(toAnswers(savedForm.instructions));
    setToneDraft(null);
    setError('');
    setSaved(false);
  }

  async function save(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setSaved(false);
    setError('');
    try {
      let next = form;
      if (isDemoMode) localStorage.setItem(DEMO_KEY, JSON.stringify(form));
      else next = await staffRequest('/api/agent-profile', { method: 'PUT', body: form });
      setForm(next);
      setSavedForm(next);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      {error && <p className="form-error" role="alert">{error}</p>}

      {form ? (
        <form className="agent-layout" onSubmit={save}>
          <div className="agent-form">
            <section className="card agent-section" aria-labelledby="greeting-title">
              <div className="agent-section-head">
                <h2 id="greeting-title">ประโยคแรกเมื่อรับสาย</h2>
                <p>สิ่งที่ลูกค้าได้ยินทันทีที่น้องไอติมรับสาย</p>
              </div>
              <textarea rows={2} maxLength={300} value={form.greeting} placeholder={DEFAULT_GREETING}
                aria-label="ประโยคแรกเมื่อรับสาย" onChange={(e) => set('greeting', e.target.value)} />
              <div className="agent-row">
                {!form.greeting && <button type="button" className="link-btn" onClick={() => set('greeting', DEFAULT_GREETING)}>ใช้ประโยคตัวอย่าง</button>}
                <span className="hint agent-count">{form.greeting.length}/300</span>
              </div>
            </section>

            <section className="card agent-section" aria-labelledby="tone-title">
              <div className="agent-section-head">
                <h2 id="tone-title">น้ำเสียงและบุคลิก</h2>
                <p>เลือกแบบที่ใกล้กับร้านที่สุด หรือสร้างแบบของร้านเองเก็บไว้ใช้</p>
              </div>
              <div className="tone-options" role="radiogroup" aria-labelledby="tone-title">
                {allTones.map((tone) => {
                  const active = activeTone?.id === tone.id;
                  return (
                    <div key={tone.id} className={'tone-option' + (active ? ' active' : '')}>
                      <button type="button" role="radio" aria-checked={active} className="tone-pick" onClick={() => { set('persona', tone.text); setToneDraft(null); }}>
                        <span className="tone-check" aria-hidden="true">{active && <CheckIcon width={14} height={14} />}</span>
                        <strong>{tone.name}</strong>
                        <span className="tone-sub">{tone.example || tone.text}</span>
                      </button>
                      {tone.custom && (
                        <span className="tone-tools">
                          <button type="button" className="link-btn" onClick={() => setToneDraft({ ...tone })}>แก้ไข</button>
                          <button type="button" className="link-btn tone-delete" onClick={() => deleteTone(tone)}>ลบ</button>
                        </span>
                      )}
                    </div>
                  );
                })}
                {form.tones.length < 12 && (
                  <button type="button" className="tone-option tone-add" onClick={() => setToneDraft({ id: null, name: '', text: form.persona.trim() && !activeTone ? form.persona : '' })}>
                    <strong>+ สร้างน้ำเสียงใหม่</strong>
                    <span className="tone-sub">ตั้งชื่อและบอกว่าอยากให้พูดแบบไหน</span>
                  </button>
                )}
              </div>

              {toneDraft && (
                <div className="tone-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setToneDraft(null); }}>
                  <section className="tone-modal" role="dialog" aria-modal="true" aria-labelledby="tone-modal-title">
                    <div className="tone-modal-head">
                      <div>
                        <span className="section-label">CUSTOM VOICE</span>
                        <h3 id="tone-modal-title">{toneDraft.id ? 'แก้ไขน้ำเสียง' : 'สร้างน้ำเสียงใหม่'}</h3>
                        <p>กำหนดบุคลิกและวิธีพูดของน้องไอติมสำหรับร้านของคุณ</p>
                      </div>
                      <button type="button" className="icon-btn" aria-label="ปิดหน้าต่าง" onClick={() => setToneDraft(null)}><XIcon /></button>
                    </div>
                    <label className="input-group">ชื่อน้ำเสียง
                      <input autoFocus maxLength={40} value={toneDraft.name} placeholder="เช่น ช่างคุย เป็นกันเอง" onChange={(e) => setToneDraft({ ...toneDraft, name: e.target.value })} />
                    </label>
                    <label className="input-group">อยากให้น้องไอติมพูดแบบไหน
                      <textarea rows={5} maxLength={1200} value={toneDraft.text} placeholder="เช่น พูดเหมือนพนักงาน Call Center ใจเย็น อธิบายง่าย เรียกลูกค้าว่าพี่"
                        onChange={(e) => setToneDraft({ ...toneDraft, text: e.target.value })} />
                    </label>
                    <div className="tone-editor-actions">
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => setToneDraft(null)}>ยกเลิก</button>
                      <button type="button" className="btn btn-dark btn-sm" disabled={!toneDraft.name.trim() || !toneDraft.text.trim()} onClick={saveTone}>
                        {toneDraft.id ? 'บันทึกการแก้ไข' : 'เพิ่มและใช้น้ำเสียงนี้'}
                      </button>
                    </div>
                  </section>
                </div>
              )}
            </section>


          </div>

          <aside className="agent-side" aria-label="ตัวอย่างตอนรับสาย">
            <div className="card agent-preview">
              <span className="section-label">ลูกค้าจะได้ยินแบบนี้</span>
              <div className="agent-call">
                <span className="agent-avatar"><BrandMark size={34} /></span>
                <p className="agent-bubble">{form.greeting.trim() || DEFAULT_GREETING}</p>
              </div>
              {filledAnswers.slice(0, 2).map((row) => (
                <div key={row.id} className="agent-qa">
                  <p className="agent-bubble agent-bubble-customer">ขอถามเรื่อง{row.topic}หน่อยครับ</p>
                  <div className="agent-call">
                    <span className="agent-avatar"><BrandMark size={34} /></span>
                    <p className="agent-bubble">{row.answer}</p>
                  </div>
                </div>
              ))}
              <div className="agent-preview-tone">
                <span>น้ำเสียง: {activeTone ? activeTone.name : form.persona.trim() ? 'กำหนดเอง' : 'ค่าตั้งต้นของน้องไอติม'}</span>
                {(activeTone?.example || form.persona.trim()) && <p>{activeTone?.example || form.persona}</p>}
              </div>
            </div>
            <div className="card agent-always">
              <h2>น้องไอติมทำเสมอ</h2>
              <ul>{ALWAYS.map((item) => <li key={item}><CheckIcon width={16} height={16} />{item}</li>)}</ul>
              <p className="hint">ข้อเหล่านี้ล็อกไว้ ข้อความในหน้านี้เปลี่ยนไม่ได้</p>
            </div>
          </aside>

            <section className="card agent-section" aria-labelledby="notes-title">
              <div className="agent-section-head">
                <h2 id="notes-title">คำตอบสำเร็จรูป</h2>
                <p>ลูกค้ามักถามเรื่องไหน ให้น้องไอติมตอบอย่างไร ใส่ทีละเรื่อง</p>
              </div>
              {answers.length > 0 ? (
                <ul className="answer-list" aria-label="รายการคำตอบสำเร็จรูป">
                  {answers.map((row, index) => {
                    const template = ANSWER_TEMPLATES.find((item) => item.topic === row.topic.trim());
                    return (
                      <li key={row.id} className="answer-row">
                        <span className="answer-index">{String(index + 1).padStart(2, '0')}</span>
                        <label className="answer-topic">
                          <span>เมื่อลูกค้าถามเรื่อง</span>
                          <input value={row.topic} maxLength={60} placeholder="เช่น เวลาเปิดร้าน" onChange={(e) => changeAnswer(row.id, { topic: e.target.value })} />
                        </label>
                        <label className="answer-text">
                          <span>น้องไอติมจะตอบว่า</span>
                          <textarea rows={2} maxLength={500} value={row.answer} placeholder={template?.hint || 'เขียนคำตอบที่ต้องการให้ไอติมพูด'} onChange={(e) => changeAnswer(row.id, { answer: e.target.value })} />
                        </label>
                        <button type="button" className="icon-btn answer-remove" aria-label={`ลบคำตอบ ${row.topic || ''}`} onClick={() => removeAnswer(row.id)}><XIcon /></button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="answer-empty">
                  <strong>ยังไม่มีคำตอบสำเร็จรูป</strong>
                  <span>เริ่มจากเลือกหัวข้อแนะนำด้านล่าง หรือเพิ่มเรื่องที่ลูกค้าถามบ่อยของร้านคุณ</span>
                </div>
              )}
              <div className="answer-builder">
                <div className="answer-builder-head">
                  <div>
                    <strong>เพิ่มหัวข้อคำถาม</strong>
                    <span>เลือกหัวข้อเพื่อสร้างช่องคำตอบให้อัตโนมัติ</span>
                  </div>
                  <span className="answer-total">{answers.length} รายการ</span>
                </div>
                <div className="quick-lines" role="group" aria-label="เพิ่มเรื่องที่ลูกค้าถามบ่อย">
                  {ANSWER_TEMPLATES.filter((item) => !usedTopics.has(item.topic)).map((item) => (
                    <button key={item.topic} type="button" className="pill" onClick={() => addAnswer(item.topic)}><span aria-hidden="true">＋</span>{item.topic}</button>
                  ))}
                  <button type="button" className="pill pill-dark" onClick={() => addAnswer()}><span aria-hidden="true">＋</span>เพิ่มหัวข้อเอง</button>
                </div>
              </div>
            </section>

          <div className={`agent-savebar${dirty ? " is-visible" : ""}`} aria-hidden={!dirty}>
            <span className="hint" role="status">
              {saved ? 'บันทึกแล้ว' : dirty ? 'มีการแก้ไขที่ยังไม่บันทึก' : 'ช่องที่เว้นว่าง น้องไอติมใช้ค่าตั้งต้น'}
            </span>
            <div className="agent-savebar-actions">
              <button type="button" className="btn btn-light agent-cancel-btn" onClick={cancelChanges} disabled={saving || !dirty}>ยกเลิก</button>
              <button type="submit" className="btn btn-dark" disabled={saving || !dirty}>{saving ? 'กำลังบันทึก…' : 'บันทึก'}</button>
            </div>
          </div>
        </form>
      ) : !error && <p className="muted" role="status">กำลังโหลดการตั้งค่า…</p>}
    </>
  );
}
