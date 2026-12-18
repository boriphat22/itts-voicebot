# Frontend Structure Refactor — 2026-12-17

## Completed in this pass

- ย้าย global stylesheet จาก `app/globals.css` ไป `styles/app.css`
- ย้าย public landing stylesheet จาก `app/itim-hero.css` ไป `styles/marketing.css`
- ย้าย stylesheet backup ออกจาก runtime source ไป `docs/archive/marketing-before-floating-nav.css`
- ปรับ stylesheet imports ใน root layout และ public landing route ให้ชี้ path ใหม่
- เพิ่มเอกสารโครงสร้างและกติกา stylesheet ownership

## Why

ก่อนจัดระเบียบ CSS ทั้งสองชุดอยู่ปะปนในโฟลเดอร์ App Router ทำให้แยกความรับผิดชอบระหว่าง workspace UI กับ public marketing UI ได้ยาก และไฟล์ backup อยู่ในโฟลเดอร์ source เดียวกับไฟล์ที่ใช้งานจริง

## Audit observations

- `app/page.jsx` มีประมาณ 2,212 บรรทัดและรวม Landing component กับข้อมูล/เนื้อหาหลายส่วน
- `styles/app.css` มีประมาณ 876 บรรทัด
- `styles/marketing.css` มีประมาณ 1,707 บรรทัด
- จาก static selector scan พบ selector ที่ปรากฏซ้ำหลายครั้งใน marketing stylesheet (เช่น hero layout, navbar, contact/footer) และใน app stylesheet (เช่น product/settings selectors)
- การพบ selector ซ้ำไม่ได้แปลว่าเป็น bug ทุกกรณี เพราะบางกฎอยู่คนละ media query หรือเป็น intentional responsive/variant override แต่เป็นสัญญาณว่าต้อง refactor แบบมี visual regression check

## Not changed intentionally

- API, Supabase, database schema, auth/session flow, business logic, data model, routes และ workflow
- dependencies และ lockfile
- existing uncommitted edits ของผู้ใช้
- ไม่ได้ commit, push หรือ deploy

## Remaining work required for a true no-overlap architecture

1. แยก Landing เป็น components/marketing/sections (Navbar, Hero, ProductDemo, Features, CTA, Contact, Footer) โดยย้าย markup เดิมแบบตรงตัวและยก state/handlers ผ่าน props
2. แยก content arrays/constants ไป components/marketing/data
3. แยก CSS ตาม component และกำหนด namespace ต่อ component
4. ตรวจ selector collision ข้าม stylesheet และรวม declarations เฉพาะเมื่อเทียบ cascade/media context แล้ว
5. ตรวจ screenshot desktop/mobile ของทุก section ก่อนลบ legacy overrides

## Verification

- Build and diff checks are recorded in the final task report; no visual regression is claimed unless fresh screenshots are captured.
