# Stylesheet Ownership

## app.css
เจ้าของ: Root application styles, dashboard/workspace, login, shared UI primitives.

- Import จาก `app/layout.jsx` เท่านั้น
- ใช้ prefix ตาม feature เมื่อเพิ่ม selector ใหม่ เช่น `.workspace-*`, `.login-*`, `.settings-*`
- หลีกเลี่ยง selector กว้าง เช่น `header`, `section`, `.main`, `button` หากไม่จำเป็น
- ห้ามใส่กฎเฉพาะ Landing/marketing ในไฟล์นี้

## marketing.css
เจ้าของ: Public website, hero, campaign composition, floating navbar, CTA, contact และ footer.

- Import จาก `app/page.jsx` เท่านั้น
- กฎของ public website ต้องอยู่ใต้ `.landing` หรือ namespace ของ marketing component
- ห้ามใช้ selector ทั่วไปที่ไป override workspace เช่น `.main`, `.card`, `header` แบบไม่ scope
- จัดกฎตามลำดับ: tokens/พื้นฐาน → component base → variants → responsive → motion/accessibility
- อย่าเพิ่ม override block ซ้ำท้ายไฟล์เพื่อแก้เฉพาะหน้า ให้แก้ rule เจ้าของ component และลบกฎเก่าหลัง screenshot regression ผ่าน

## Change protocol
1. ระบุ component/section ที่เป็นเจ้าของ style ก่อนแก้
2. ค้นหา selector เดิมทั้งหมดในไฟล์ทั้งสองก่อนเพิ่มกฎ
3. หลีกเลี่ยง !important; ใช้เฉพาะกรณีจำเป็นและต้องมีเหตุผล
4. ตรวจ desktop/mobile และ reduced-motion
5. ห้ามลบกฎซ้ำเพียงเพราะ selector เหมือนกัน: ต้องเปรียบเทียบ declarations, media context และ source order ก่อน
