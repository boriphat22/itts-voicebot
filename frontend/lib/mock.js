// ข้อมูลตัวอย่างสำหรับโหมดที่ยังไม่ได้ต่อ Supabase (ชื่อและเบอร์เป็นของสมมติ)
// เวลาทุกสายคำนวณย้อนหลังจาก "ตอนนี้" เสมอ จึงไม่มีสายไหนเวลาล้ำอนาคต ไม่ว่าจะเปิดเดโมกี่โมง

const MIN = 60 * 1000;
const DAY = 24 * 60 * MIN;

// สายของวันนี้: กี่นาทีที่แล้ว
const minutesAgo = (m) => new Date(Date.now() - m * MIN).toISOString();

// สายของวันก่อน ๆ: ย้อนไป n วัน ตามเวลาที่กำหนด (อดีตแน่นอนเพราะ n >= 1)
const daysAgoAt = (n, hh, mm) => {
  const d = new Date(Date.now() - n * DAY);
  d.setHours(hh, mm, 0, 0);
  return d.toISOString();
};

// วันเสาร์ล่าสุดที่ผ่านมาแล้ว (อย่างน้อย 1 วันก่อน) ใช้โชว์สายที่โทรเข้าวันหยุด
const lastSaturdayAt = (hh, mm) => {
  const today = new Date().getDay(); // 0 = อาทิตย์, 6 = เสาร์
  const back = ((today - 6 + 7) % 7) || 7;
  return daysAgoAt(back, hh, mm);
};

const plus = (iso, sec) => new Date(new Date(iso).getTime() + sec * 1000).toISOString();

export const mockCustomers = [
  { id: 'c1', phone: '+66891111187', name: 'คุณสมชาย ใจดี', company: 'สมาชิก 123456', note: 'แต้มคงเหลือ 1,250 แต้ม หมดอายุ 31 มี.ค. 2570', created_at: '2026-03-02T00:00:00Z' },
  { id: 'c2', phone: '+66811119902', name: 'คุณสมศักดิ์ วงศ์ไทย', company: 'สมาชิก 204518', note: 'รถตู้บริษัท เติมดีเซลประจำ', created_at: '2026-05-11T00:00:00Z' },
  { id: 'c3', phone: '+66821113344', name: 'คุณปรียา แสงทอง', company: 'สมาชิก 318842', note: '', created_at: '2026-07-20T00:00:00Z' },
  { id: 'c4', phone: '+66871116120', name: 'คุณอนุชา เพชรรัตน์', company: 'สมาชิก 117730', note: 'ขอใบกำกับภาษีทุกครั้ง', created_at: '2026-02-15T00:00:00Z' },
  { id: 'c5', phone: '+66951112271', name: 'คุณกมลชนก บุญมา', company: 'สมาชิก 402291', note: 'รับข่าวสารทางอีเมล', created_at: '2026-06-01T00:00:00Z' },
  { id: 'c6', phone: '+66841115508', name: 'คุณวีระ จันทร์เพ็ญ', company: 'สมาชิก 150908', note: '', created_at: '2026-04-09T00:00:00Z' },
];

const bot = (text) => ({ role: 'bot', text });
const cus = (text) => ({ role: 'customer', text });
const GREET = 'สวัสดีค่ะ ศูนย์บริการลูกค้า น้องไอติมยินดีให้บริการค่ะ วันนี้ให้ช่วยเรื่องอะไรดีคะ';

const t = {
  k7: minutesAgo(3),
  k6: minutesAgo(15),
  k1: minutesAgo(48),
  k2: minutesAgo(130),
  k3: minutesAgo(240),
  k5: minutesAgo(285),
  k8: daysAgoAt(1, 19, 40),
  k9: daysAgoAt(2, 12, 20),
  k10: lastSaturdayAt(10, 35),
  k0: daysAgoAt(4, 10, 15),
};

// stage: received → transcribed → summarized → sent | failed
export const mockCalls = [
  {
    id: 'k7', caller_phone: '+66951112271', customer_id: 'c5', customer_type: 'existing',
    started_at: t.k7, ended_at: plus(t.k7, 74), stage: 'received', topic: null, summary: null, summary_en: null, line_error: null,
    transcript: [],
  },
  {
    id: 'k6', caller_phone: '+66831110092', customer_id: null, customer_type: 'new',
    started_at: t.k6, ended_at: plus(t.k6, 121), stage: 'transcribed', topic: null, summary: null, summary_en: null, line_error: null,
    transcript: [
      bot(GREET),
      cus('ศูนย์บริการเปิดวันเสาร์กี่โมงครับ'),
      bot('วันเสาร์เปิด 9 โมงเช้าถึง 5 โมงเย็นค่ะ'),
    ],
  },
  {
    id: 'k1', caller_phone: '+66891111187', customer_id: 'c1', customer_type: 'existing',
    started_at: t.k1, ended_at: plus(t.k1, 68), stage: 'sent', topic: 'เช็กแต้มสะสม', line_error: null,
    summary: 'คุณสมชาย (สมาชิก 123456) เช็กแต้มสะสม แจ้งยอด 1,250 แต้ม หมดอายุ 31 มี.ค. 2570 และอัตราแลก 100 แต้ม = ส่วนลดน้ำมัน 10 บาท',
    summary_en: 'Khun Somchai (member 123456) checked his points: 1,250 points, expiring 31 Mar 2027. Told him 100 points = 10 baht fuel discount.',
    transcript: [
      bot('สวัสดีค่ะคุณสมชาย ยินดีให้บริการค่ะ วันนี้ให้ช่วยเรื่องอะไรดีคะ'),
      cus('อยากเช็กแต้มสะสมครับ'),
      bot('คุณสมชายมีแต้มคงเหลือหนึ่งพันสองร้อยห้าสิบแต้ม หมดอายุ 31 มีนาคม 2570 ค่ะ'),
      cus('แลกได้เท่าไหร่ครับ'),
      bot('ทุก 100 แต้ม แลกส่วนลดน้ำมันได้ 10 บาทค่ะ'),
    ],
  },
  {
    id: 'k2', caller_phone: '+66861117730', customer_id: null, customer_type: 'new',
    started_at: t.k2, ended_at: plus(t.k2, 52), stage: 'sent', topic: 'ราคาน้ำมัน', line_error: null,
    summary: 'ผู้โทรสอบถามราคาน้ำมันวันนี้ แจ้งแก๊สโซฮอล์ 95 ลิตรละ 35.05 บาท และดีเซล B7 ลิตรละ 31.94 บาท',
    summary_en: 'Caller asked for today\'s fuel prices: Gasohol 95 at 35.05 baht/litre and Diesel B7 at 31.94 baht/litre.',
    transcript: [
      bot(GREET),
      cus('วันนี้แก๊สโซฮอล์ 95 ลิตรละเท่าไหร่ครับ'),
      bot('วันนี้แก๊สโซฮอล์ 95 ลิตรละสามสิบห้าบาทห้าสตางค์ค่ะ'),
      cus('แล้วดีเซลล่ะ'),
      bot('ดีเซล B7 ลิตรละสามสิบเอ็ดบาทเก้าสิบสี่สตางค์ค่ะ'),
    ],
  },
  {
    id: 'k3', caller_phone: '+66871116120', customer_id: 'c4', customer_type: 'existing',
    started_at: t.k3, ended_at: plus(t.k3, 134), stage: 'failed', topic: 'ขอข้อมูลทางอีเมล',
    line_error: 'ส่งอีเมลไม่สำเร็จ: กล่องอีเมลปลายทางเต็ม ระบบจะลองส่งใหม่อีกครั้งใน 30 นาที',
    summary: 'คุณอนุชาขอใบกำกับภาษีเดือนที่แล้วทางอีเมล ยืนยันอีเมลแล้ว แต่ส่งไม่สำเร็จ ต้องให้เจ้าหน้าที่ติดตาม',
    summary_en: 'Khun Anucha asked for last month\'s tax invoice by email. Email confirmed, but delivery failed; staff to follow up.',
    transcript: [
      bot('สวัสดีค่ะคุณอนุชา ยินดีให้บริการค่ะ'),
      cus('ขอใบกำกับภาษีเดือนที่แล้วส่งทางอีเมลได้ไหมครับ'),
      bot('ได้ค่ะ ส่งไปที่อีเมลเดิมที่ลงทะเบียนไว้นะคะ'),
      cus('ครับ'),
    ],
  },
  {
    id: 'k5', caller_phone: '+66811119902', customer_id: 'c2', customer_type: 'existing',
    started_at: t.k5, ended_at: plus(t.k5, 130), stage: 'sent', topic: 'ขอข้อมูลทางอีเมล', line_error: null,
    summary: 'คุณสมศักดิ์ขอรายละเอียดโปรโมชันบัตรสมาชิกสำหรับรถบริษัท ยืนยันอีเมลแล้ว ระบบส่งเอกสารให้หลังวางสาย',
    summary_en: 'Khun Somsak asked for details of the fleet member promotion. Email confirmed; documents sent after the call.',
    transcript: [
      bot('สวัสดีค่ะคุณสมศักดิ์ ยินดีให้บริการค่ะ'),
      cus('ขอรายละเอียดโปรโมชันสำหรับรถบริษัทหน่อยครับ ส่งทางอีเมล'),
      bot('ได้ค่ะ รบกวนสะกดอีเมลทีละตัวค่ะ'),
      cus('เอส โอ เอ็ม แอท อี เอ็กซ์ เอ เอ็ม พี แอล อี จุด ซีโอเอ็ม'),
      bot('ทวนนะคะ som@example.com ถูกต้องไหมคะ จะส่งให้ภายในวันนี้ค่ะ'),
    ],
  },
  {
    id: 'k8', caller_name: 'คุณภาคิน ทองมา', caller_phone: '+66861117731',
    customer_id: null, customer_type: 'new',
    started_at: t.k8, ended_at: plus(t.k8, 88), stage: 'sent', topic: 'ราคาน้ำมัน', line_error: null,
    summary: 'คุณภาคินโทรหลังเวลาทำการ ถามราคา E20 วันนี้ แจ้งลิตรละ 32.94 บาท',
    summary_en: 'Khun Pakin called after hours asking for today\'s E20 price: 32.94 baht/litre.',
    transcript: [
      bot(GREET),
      cus('E20 วันนี้เท่าไหร่ครับ'),
      bot('E20 วันนี้ลิตรละสามสิบสองบาทเก้าสิบสี่สตางค์ค่ะ'),
    ],
  },
  {
    id: 'k9', caller_name: 'คุณจิราพร แก้วใส', caller_phone: '+66921110416',
    customer_id: null, customer_type: 'new',
    started_at: t.k9, ended_at: plus(t.k9, 96), stage: 'sent', topic: 'ส่งต่อเจ้าหน้าที่', line_error: null,
    summary: 'คุณจิราพรแจ้งว่ายอดชำระในใบแจ้งหนี้ไม่ตรง ขอคุยกับเจ้าหน้าที่ โอนสายให้ทีม Call Center แล้ว',
    summary_en: 'Khun Jiraporn reported a billing mismatch and asked for a person. Transferred to the call center team.',
    transcript: [
      bot(GREET),
      cus('ยอดในใบแจ้งหนี้ไม่ตรงค่ะ ขอคุยกับเจ้าหน้าที่'),
      bot('ขออภัยค่ะ ขอโอนสายให้เจ้าหน้าที่ดูแลนะคะ'),
    ],
  },
  {
    id: 'k10', caller_phone: '+66821113344', customer_id: 'c3', customer_type: 'existing',
    started_at: t.k10, ended_at: plus(t.k10, 85), stage: 'sent', topic: 'เช็กแต้มสะสม', line_error: null,
    summary: 'คุณปรียาโทรวันเสาร์ เช็กแต้มสะสม 860 แต้ม และถามวิธีแลกส่วนลด แนะนำให้แจ้งพนักงานก่อนชำระเงิน',
    summary_en: 'Khun Preeya called on Saturday to check points (860) and how to redeem; told her to tell staff before paying.',
    transcript: [
      bot('สวัสดีค่ะคุณปรียา ยินดีให้บริการค่ะ'),
      cus('เช็กแต้มหน่อยค่ะ แล้วแลกยังไง'),
      bot('คุณปรียามีแปดร้อยหกสิบแต้มค่ะ แจ้งพนักงานก่อนชำระเงินเพื่อแลกส่วนลดได้เลยค่ะ'),
    ],
  },
  {
    id: 'k0', caller_phone: '+66891111187', customer_id: 'c1', customer_type: 'existing',
    started_at: t.k0, ended_at: plus(t.k0, 60), stage: 'sent', topic: 'ราคาน้ำมัน', line_error: null,
    summary: 'คุณสมชายถามราคาดีเซลพรีเมียมวันนี้ แจ้งลิตรละ 43.44 บาท',
    summary_en: 'Khun Somchai asked for today\'s premium diesel price: 43.44 baht/litre.',
    transcript: [
      bot('สวัสดีค่ะคุณสมชาย ยินดีให้บริการค่ะ'),
      cus('ดีเซลพรีเมียมวันนี้เท่าไหร่ครับ'),
      bot('ลิตรละสี่สิบสามบาทสี่สิบสี่สตางค์ค่ะ'),
    ],
  },
];

// ข้อมูลที่น้องไอติมใช้ตอบ (ข้อมูลเดโม): ข้อมูลปั๊มของลูกค้า + บริการของ ITTS
export const mockProducts = [
  { id: 'p1', name: 'แก๊สโซฮอล์ 95', category: 'ราคาน้ำมันวันนี้', description: 'ลิตรละ 35.05 บาท', enabled: true },
  { id: 'p2', name: 'แก๊สโซฮอล์ 91', category: 'ราคาน้ำมันวันนี้', description: 'ลิตรละ 34.68 บาท', enabled: true },
  { id: 'p3', name: 'E20', category: 'ราคาน้ำมันวันนี้', description: 'ลิตรละ 32.94 บาท', enabled: true },
  { id: 'p4', name: 'ดีเซล B7', category: 'ราคาน้ำมันวันนี้', description: 'ลิตรละ 31.94 บาท', enabled: true },
  { id: 'p5', name: 'ดีเซลพรีเมียม', category: 'ราคาน้ำมันวันนี้', description: 'ลิตรละ 43.44 บาท', enabled: true },
  { id: 'p6', name: 'แลกแต้มเป็นส่วนลด', category: 'แต้มสะสม', description: 'ทุก 100 แต้ม แลกส่วนลดน้ำมันได้ 10 บาท แจ้งพนักงานก่อนชำระเงิน', enabled: true },
  { id: 'p7', name: 'อายุแต้ม', category: 'แต้มสะสม', description: 'แต้มมีอายุ 1 ปี นับจากวันที่ได้รับ', enabled: true },
  { id: 'p8', name: 'โปรโมชันสมาชิก', category: 'เอกสารส่งทางอีเมล', description: 'รายละเอียดโปรโมชันประจำเดือน ส่งให้ลูกค้าทางอีเมลหลังวางสาย', enabled: true },
  { id: 'p9', name: 'โปรโมชันรถบริษัท (Fleet)', category: 'เอกสารส่งทางอีเมล', description: 'สิทธิพิเศษสำหรับบัตรสมาชิกนิติบุคคล', enabled: true },
  {
    "id": "s1",
    "name": "AI Voicebot – น้องไอติม",
    "category": "โซลูชัน ITTS",
    "description": "ผู้ช่วยเสียง AI สำหรับรับสาย สนทนากับลูกค้า และสรุปข้อมูลการติดต่อ",
    "enabled": true,
    "questions": [
      "ต้องการให้ไอติมช่วยรับสายเรื่องใดเป็นหลักคะ",
      "ปัจจุบันมีปริมาณสายเข้าเฉลี่ยวันละกี่สายคะ"
    ]
  },
  {
    "id": "s2",
    "name": "Cloud Contact Center",
    "category": "โซลูชัน ITTS",
    "description": "ระบบบริหารจัดการงาน Contact Center บน Cloud สำหรับทีมบริการลูกค้า",
    "enabled": true,
    "questions": [
      "มีเจ้าหน้าที่ให้บริการกี่คนคะ",
      "ต้องการจัดการช่องทางติดต่อใดบ้างคะ"
    ]
  },
  {
    "id": "s3",
    "name": "Cloud PBX",
    "category": "โซลูชัน ITTS",
    "description": "ระบบโทรศัพท์องค์กรบน Cloud รองรับการจัดการเบอร์และการติดต่อภายในองค์กร",
    "enabled": true,
    "questions": [
      "มีจำนวนผู้ใช้งานหรือเบอร์ภายในประมาณเท่าไหร่คะ",
      "ต้องการใช้งานหลายสาขาหรือไม่คะ"
    ]
  },
  {
    "id": "s4",
    "name": "Cloud CRM",
    "category": "โซลูชัน ITTS",
    "description": "ระบบจัดการข้อมูลลูกค้าและประวัติการติดต่อ เพื่อให้ทีมดูแลลูกค้าได้ต่อเนื่อง",
    "enabled": true,
    "questions": [
      "ปัจจุบันจัดเก็บข้อมูลลูกค้าด้วยระบบใดคะ",
      "ต้องการให้ทีมใดเข้าถึงข้อมูลลูกค้าบ้างคะ"
    ]
  },
  {
    "id": "s5",
    "name": "ระบบจัดการสายและบันทึกเสียง",
    "category": "ฟีเจอร์และการทำงาน",
    "description": "จัดเก็บข้อมูลการโทรและรายละเอียดการสนทนา เพื่อใช้ตรวจสอบและติดตามงาน",
    "enabled": true,
    "questions": [
      "ต้องการเก็บประวัติการโทรย้อนหลังนานเท่าไหร่คะ"
    ]
  },
  {
    "id": "s6",
    "name": "สรุปบทสนทนาอัตโนมัติ",
    "category": "ฟีเจอร์และการทำงาน",
    "description": "ช่วยสรุปประเด็นสำคัญจากการสนทนาให้ทีมงานนำไปติดตามต่อได้สะดวก",
    "enabled": true,
    "questions": [
      "ต้องการสรุปข้อมูลในรูปแบบใดเป็นพิเศษไหมคะ"
    ]
  },
  {
    "id": "s7",
    "name": "รายงานและวิเคราะห์การโทร",
    "category": "ฟีเจอร์และการทำงาน",
    "description": "ดูภาพรวมปริมาณสาย สถานะการติดต่อ และข้อมูลประกอบการให้บริการ",
    "enabled": true,
    "questions": [
      "ต้องการดูรายงานรายวัน รายสัปดาห์ หรือรายเดือนคะ"
    ]
  },
  {
    "id": "s8",
    "name": "LINE Integration",
    "category": "การเชื่อมต่อระบบ",
    "description": "ส่งต่อข้อมูลสรุปและการแจ้งเตือนผ่าน LINE ตามการตั้งค่าของระบบ",
    "enabled": true,
    "questions": [
      "ต้องการส่งข้อมูลไปยัง LINE กลุ่มหรือบัญชีใดคะ"
    ]
  },
  {
    "id": "s9",
    "name": "CRM Integration",
    "category": "การเชื่อมต่อระบบ",
    "description": "เชื่อมโยงข้อมูลการติดต่อกับระบบ CRM เพื่อให้ข้อมูลลูกค้าต่อเนื่อง",
    "enabled": true,
    "questions": [
      "ปัจจุบันใช้งาน CRM ชื่ออะไรคะ",
      "มีข้อมูลส่วนใดที่ต้องการเชื่อมต่อเป็นพิเศษไหมคะ"
    ]
  },
  {
    "id": "s10",
    "name": "การโอนสายไปยังเจ้าหน้าที่",
    "category": "ฟีเจอร์และการทำงาน",
    "description": "แนวทางส่งต่อการสนทนาให้เจ้าหน้าที่เมื่อจำเป็นต้องได้รับการดูแลเพิ่มเติม",
    "enabled": true,
    "questions": [
      "ต้องการโอนสายไปยังทีมใดหรือแผนกใดคะ"
    ]
  },
  {
    "id": "s11",
    "name": "เวลาทำการและการรับสายนอกเวลา",
    "category": "การใช้งานและบริการ",
    "description": "กำหนดแนวทางการรับสายและข้อความตอบกลับให้เหมาะกับเวลาทำการ",
    "enabled": true,
    "questions": [
      "เวลาทำการขององค์กรคือช่วงใดคะ",
      "วันหยุดต้องการให้ระบบตอบกลับอย่างไรคะ"
    ]
  },
  {
    "id": "s12",
    "name": "บริการดูแลและสนับสนุนระบบ",
    "category": "การใช้งานและบริการ",
    "description": "ข้อมูลการประสานงานและการขอรับความช่วยเหลือเกี่ยวกับบริการ ITTS",
    "enabled": true,
    "questions": [
      "ต้องการให้ทีมงานติดต่อกลับช่องทางใดคะ"
    ]
  }
];
