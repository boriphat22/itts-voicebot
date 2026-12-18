
export default function PartnerSection({ partnerSteps }) {
 return (
<section className="lp-section lp-partner" aria-labelledby="partner-title">
        <div className="lp-partner-head">
          <span className="eyebrow">PARTNER MODEL</span>
          <h2 id="partner-title" className="lp-h2">ITTS ขายต่อให้ลูกค้า<br/><em>ได้ใน 5 ขั้น</em></h2>
          <p>ITTS ใช้ระบบโทรศัพท์และฐานลูกค้าเดิมได้ทันที ไม่ต้องลงทุนทำ AI เอง Botnoi ดูแลบอท ITTS ดูแลลูกค้า</p>
        </div>
        <ol className="lp-partner-steps">
          {partnerSteps.map((st, i) => (
            <li key={st.t}><b>{i + 1}</b><strong>{st.t}</strong><span>{st.d}</span></li>
          ))}
        </ol>
        <div className="lp-partner-roles">
          <div><b>ITTS</b><span>ขาย ติดตั้ง ต่อ Cloud PBX และดูแลลูกค้า</span></div>
          <div><b>Botnoi</b><span>AI รับสาย บทสนทนา และระบบหลังบ้าน</span></div>
          <div className="rev"><b>รายได้ของ ITTS</b><span>ค่าติดตั้ง · ค่าบริการรายเดือนต่อคู่สาย · ค่าดูแล · ขายพ่วง Cloud PBX</span></div>
        </div>
      </section>
 );
}
