
export default function FeatureSection({ features }) {
 return (
<section className="lp-section lp-feature-section" aria-labelledby="features-title">
        <div className="lp-feature-intro">
          <div>
            <span className="eyebrow">จากสายเรียกเข้า สู่คำตอบที่ถูกต้อง</span>
            <h2 id="features-title" className="lp-h2">หนึ่งสายสนทนา<br/><em>ลดภาระ Call Center ได้จริง</em></h2>
          </div>
          <p>น้องไอติม รับคำถามซ้ำ ๆ แทนเจ้าหน้าที่ ทีมจึงมีเวลาดูแลเรื่องที่ต้องใช้คนจริง</p>
        </div>
        <div className="lp-feature-chapters">
          {features.map((feature, index) => (
            <article className={`lp-feature-chapter lp-feature-chapter-${index + 1}`} key={feature.title}>
              <div className="lp-feature-chapter-copy">
                <span className="lp-feature-kicker"><b>0{index + 1}</b><i /> {["ไม่มีสายรอคิว","รู้จักคนที่โทรเข้ามา","ตอบจากข้อมูลในระบบ","ส่งข้อมูลต่อให้ลูกค้า"][index]}</span>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
                <span className="lp-feature-proof">{feature.subtitle}</span>
              </div>
              <div className={`lp-feature-art lp-feature-art-${index + 1}`} aria-hidden="true">
                {index === 0 && <div className="lp-art-call">
                  <span className="lp-art-overline">INCOMING CALL <i /></span>
                  <div className="lp-art-avatar">ก</div>
                  <strong>สายเรียกเข้า</strong><small>Call Center · 3 สายพร้อมกัน</small>
                  <div className="lp-art-wave">{Array.from({length:25},(_,i)=><i key={i} style={{"--bar":`${18+((i*17)%48)}px`}} />)}</div>
                  <span className="lp-art-call-state"><i/> น้องไอติมกำลังรับสาย</span>
                </div>}
                {index === 1 && <div className="lp-art-customer">
                  <span className="lp-art-overline">CALLER IDENTIFIED</span>
                  <div className="lp-art-customer-head"><div className="lp-art-avatar">ส</div><div><strong>คุณสมชาย</strong><small>สมาชิก 123456</small></div><span>✓ รู้จักแล้ว</span></div>
                  <div className="lp-art-customer-line"><span>เบอร์โทรศัพท์</span><b>099-999-9999</b></div>
                  <div className="lp-art-customer-line"><span>แต้มคงเหลือ</span><b>1,250 แต้ม</b></div>
                  <div className="lp-art-greeting">“สวัสดีค่ะคุณสมชาย วันนี้ให้ช่วยเรื่องอะไรดีคะ”</div>
                </div>}
                {index === 2 && <div className="lp-art-transcript">
                  <span className="lp-art-overline">LIVE CONVERSATION · 00:42</span>
                  <div className="lp-art-chat-row"><span>ลูกค้า</span><p>วันนี้ E20 ลิตรละเท่าไหร่ครับ</p></div>
                  <div className="lp-art-chat-row is-ai"><span>น้องไอติม</span><p>วันนี้ E20 ลิตรละ 32.94 บาทค่ะ</p></div>
                  <div className="lp-art-chat-row"><span>ลูกค้า</span><p>ส่งโปรโมชันสมาชิกทางอีเมลได้ไหมครับ</p></div>
                  <div className="lp-art-listening"><i/> กำลังดึงข้อมูลจากระบบ</div>
                </div>}
                {index === 3 && <div className="lp-art-summary">
                  <div className="lp-art-summary-top"><span>CALL SUMMARY</span><b>ส่งอีเมลแล้ว ✓</b></div>
                  <div className="lp-art-language"><span>@</span><small>demo@example.com</small></div>
                  <strong>สิ่งที่ส่งให้ลูกค้า</strong>
                  <ul><li>รายละเอียดโปรโมชันสมาชิก</li><li>วิธีแลกแต้มเป็นส่วนลดน้ำมัน</li></ul>
                  <div className="lp-art-delivery"><span>ส่งต่อผ่าน</span><b><i>↗</i> อีเมล + CRM</b></div>
                </div>}
              </div>
            </article>
          ))}
        </div>
        <div className="lp-feature-outro"><span>ทุกสายมีความหมาย</span><b>รับสาย · ตอบ · ส่งต่อ</b></div>
      </section>
 );
}
