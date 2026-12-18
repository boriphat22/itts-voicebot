import { PhoneIcon, ChatIcon } from '@/components/Icons.jsx';
export default function HowItWorksSection({ howRef, connectSteps }) {
 return (
<section ref={howRef} className="lp-how" aria-labelledby="how-title">
        <div className="lp-section">
          <div className="lp-section-head">
            <span className="eyebrow">การเชื่อมต่อระบบ</span>
            <h2 id="how-title" className="lp-h2">ต่อกับ ITTS Cloud PBX ผ่าน SIP Trunk</h2>
            <p>โครงสร้างการทำงาน ตั้งแต่ลูกค้าโทรเข้า จนข้อมูลถูกส่งและบันทึก</p>
          </div>
          <div className="lp-call-journey">
            <div className="lp-journey-origin">
              <span className="lp-journey-orbit"><PhoneIcon width={25} height={25} /></span>
              <span className="lp-journey-origin-label">INBOUND CALL</span>
              <strong>สายเรียกเข้า</strong>
              <small>เบอร์ Call Center เดิม</small>
            </div>
            <div className="lp-journey-track">
              <div className="lp-journey-track-line"><span /></div>
              <div className="lp-journey-stages">
                {connectSteps.map((step, index) => (
                  <article key={step.number} className={index === 2 ? 'lp-journey-stage is-ai' : index === 3 ? 'lp-journey-stage is-output' : 'lp-journey-stage'}>
                    <div className="lp-journey-stage-top">
                      <span className="lp-journey-node">{step.number}</span>
                      <span className="lp-journey-stage-tag">{['SOURCE','ROUTING','AI PROCESSING','DELIVERY'][index]}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                    <span className="lp-journey-stage-foot">{['รับสายจากลูกค้า','ส่งต่อผ่านระบบโทรศัพท์','สนทนาและตอบคำถาม','ส่งข้อมูลและบันทึกผล'][index]}</span>
                  </article>
                ))}
              </div>
            </div>
            <div className="lp-journey-destination">
              <span className="lp-journey-destination-mark"><ChatIcon width={23} height={23} /></span>
              <span><small>EMAIL · CRM</small><strong>ลูกค้าได้คำตอบ</strong></span>
            </div>
          </div>
          <div className="lp-journey-note"><span>หมายเหตุ</span><p>กำหนดได้ว่าจะให้ น้องไอติม รับทุกสาย รับเฉพาะสายล้น หรือรับเฉพาะนอกเวลาทำการ และโอนกลับหาเจ้าหน้าที่ได้ทุกเมื่อ</p></div>
        </div>
      </section>
 );
}
