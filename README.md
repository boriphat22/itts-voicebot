# น้องไอติม — ITTS Voicebot

AI Voicebot รับสายเข้า บน ITTS Cloud Contact Center (ITTS × Botnoi)

```
ลูกค้าโทร → ITTS Cloud PBX → SIP Trunk → Botnoi Voicebot ──MCP──▶ backend ──▶ Supabase
                                                  │                         ▲
                                                  └── webhook หลังวางสาย ───┘
หน้าเว็บ (frontend) ──▶ Supabase + backend
```

| โฟลเดอร์ | คือ | Deploy |
|---|---|---|
| `frontend/` | Next.js หน้าเว็บ + Dashboard | Vercel (Root Directory = `frontend`) |
| `backend/` | Express API + MCP ของบอท | Vercel (Root Directory = `backend`) |

## Use case ของบอท (MCP มี 3 เครื่องมือ)

- `start_call` เรียกครั้งเดียวตอนรับสาย: ได้คำทักทาย ข้อมูลสมาชิกจากเบอร์ (ชื่อ เลขสมาชิก แต้มใน note) และ `info` (ราคาน้ำมันวันนี้ กติกาแต้ม เอกสาร)
- `find_member` หาสมาชิกจากเลขสมาชิก เมื่อโทรจากเบอร์ที่ไม่อยู่ในระบบ
- `request_email` บันทึกคำขอส่งข้อมูลทางอีเมล (ส่งจริงถ้าตั้ง `RESEND_API_KEY` + `EMAIL_FROM`)

แก้ราคาน้ำมัน/กติกาแต้มได้ที่หน้า "ข้อมูลที่บอทตอบ" · แก้แต้มสมาชิกที่หน้า "รายชื่อสมาชิก" (ช่องหมายเหตุ)

## ติดตั้ง

1. **Supabase**: สร้างโปรเจกต์ใหม่ → SQL Editor รัน `backend/supabase/schema.sql` แล้ว `backend/supabase/seed_itts.sql` → Authentication สร้างผู้ใช้ทีม Call Center
2. **Vercel backend**: Import repo, Root Directory `backend`, ตั้ง env ตาม `backend/.env.example` (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `VOICEBOT_API_KEY`, `FRONTEND_ORIGIN`)
3. **Vercel frontend**: Import repo อีกโปรเจกต์, Root Directory `frontend`, ตั้ง env ตาม `frontend/.env.example` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_BACKEND_URL`)
4. **Botnoi Voicebot**: ต่อ MCP ที่ `https://<backend>/api/mcp` header `x-api-key: <VOICEBOT_API_KEY>` และตั้ง Webhook หลังวางสายไปที่ backend (ดู `backend/README.md` หัวข้อ Webhook ของ Botnoi)
5. ทดสอบ: เพิ่มเบอร์ตัวเองในรายชื่อสมาชิก → โทรเข้า ถามแต้ม / ราคาน้ำมัน / ขอข้อมูลทางอีเมล → ดูผลใน Dashboard

ห้าม commit ไฟล์ `.env` ทุกชนิด
