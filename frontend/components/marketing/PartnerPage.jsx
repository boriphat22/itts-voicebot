import Link from 'next/link';
import styles from './PartnerPage.module.css';

const responsibilities = [
  {
    code: '01',
    name: 'ITTS',
    role: 'BUSINESS & CUSTOMER PARTNER',
    title: 'ดูแลธุรกิจและลูกค้า',
    points: [
      'นำเสนอโซลูชันให้กับลูกค้าองค์กร',
      'ดูแลระบบโทรศัพท์และการติดตั้ง Cloud PBX',
      'ประสานงานและดูแลลูกค้าหลังเปิดใช้งาน',
    ],
  },
  {
    code: '02',
    name: 'Botnoi',
    role: 'AI VOICE TECHNOLOGY',
    title: 'ดูแลเทคโนโลยี AI Voicebot',
    points: [
      'พัฒนาบทสนทนาและการทำงานของ AI',
      'ดูแลระบบ Voicebot และการประมวลผลเสียง',
      'สนับสนุนการเชื่อมต่อระบบตามขอบเขตงาน',
    ],
  },
];

const revenueStreams = [
  ['ค่าติดตั้งระบบ', 'รายได้จากการวางระบบและตั้งค่าเริ่มต้น'],
  ['ค่าบริการรายเดือน', 'รายได้ต่อคู่สายต่อเดือน มีส่วนลดตามจำนวนคู่สาย'],
  ['ค่าดูแลรายเดือน', 'บริการดูแลและสนับสนุนลูกค้า'],
  ['โซลูชันต่อยอด', 'โอกาสนำเสนอ Cloud PBX และบริการ ITTS เพิ่มเติม'],
];

export default function PartnerPage({ partnerSteps }) {
  return (
    <div className={styles.page}>
      <div className={styles.ambient} aria-hidden="true"><i/><i/><i/></div>
      <main className={styles.container}>
        <section className={styles.hero} aria-labelledby="partner-hero-title">
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}><i/> ITTS PARTNER PROGRAM</span>
            <h1 id="partner-hero-title">ต่อยอดธุรกิจสื่อสาร<br/><em>เติบโตไปกับ AI Voice</em></h1>
            <p className={styles.heroLead}>เพิ่มบริการ AI Voicebot ให้กับลูกค้าองค์กร ด้วยความเชี่ยวชาญด้านระบบสื่อสารของ ITTS และเทคโนโลยี AI Voice จาก Botnoi</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#partner-contact">พูดคุยเรื่องพาร์ทเนอร์ <span aria-hidden="true">↗</span></a>
              <a className={styles.textButton} href="#partner-model">ดูรูปแบบความร่วมมือ <span aria-hidden="true">↓</span></a>
            </div>
            <div className={styles.heroFoot}><span>IT TELECOM SOLUTION</span><i/><span>×</span><i/><span>BOTNOI GROUP</span></div>
          </div>
          <div className={styles.heroVisual} aria-label="ภาพรวมการทำงานร่วมกันของ ITTS และ Botnoi">
            <div className={styles.visualTop}><span>PARTNERSHIP ECOSYSTEM</span><b><i/> CONNECTED</b></div>
            <div className={styles.visualCore}>
              <div className={styles.partnerNode}><span className={styles.nodeIcon}>IT✳</span><b>ITTS</b><small>BUSINESS & NETWORK</small></div>
              <div className={styles.connection}><i/><span>COLLABORATE</span><i/></div>
              <div className={styles.partnerNode}><span className={styles.nodeIcon}>AI</span><b>Botnoi</b><small>AI VOICE TECHNOLOGY</small></div>
            </div>
            <div className={styles.visualResult}><span>THE RESULT</span><strong>โซลูชันเดียวที่ส่งมอบได้ครบวงจร</strong><small>ระบบสื่อสาร · AI Voicebot · การดูแลลูกค้า</small></div>
            <div className={styles.visualOrbit} aria-hidden="true"/>
          </div>
        </section>

        <section className={styles.valueStrip} aria-label="จุดเด่นของโมเดลพาร์ทเนอร์">
          <div><span>01 / YOUR STRENGTH</span><strong>ใช้ฐานลูกค้าองค์กรเดิม</strong><small>ต่อยอดจากความสัมพันธ์และบริการที่มีอยู่</small></div>
          <div><span>02 / NEW SOLUTION</span><strong>เพิ่มบริการ AI Voicebot</strong><small>ขยายข้อเสนอโดยไม่ต้องพัฒนา AI เอง</small></div>
          <div><span>03 / SHARED EXPERTISE</span><strong>แบ่งหน้าที่ชัดเจน</strong><small>ITTS ดูแลลูกค้า Botnoi ดูแลเทคโนโลยี</small></div>
        </section>

        <section className={styles.modelSection} id="partner-model" aria-labelledby="model-title">
          <div className={styles.sectionHeading}>
            <div><span className={styles.eyebrow}>PARTNER MODEL · HOW WE WORK</span><h2 id="model-title">ร่วมมือกันอย่างไร<br/><em>ให้ทุกฝ่ายเติบโต</em></h2></div>
            <p>โมเดลความร่วมมือที่ใช้ความเชี่ยวชาญของแต่ละทีมร่วมกัน ตั้งแต่การนำเสนอ ออกแบบระบบ ไปจนถึงการดูแลหลังเปิดใช้งาน</p>
          </div>
          <div className={styles.responsibilityGrid}>
            {responsibilities.map((item) => <article className={styles.responsibilityCard} key={item.code}>
              <div className={styles.cardTop}><span>{item.code}</span><small>{item.role}</small></div>
              <div className={styles.responsibilityIdentity}><b>{item.name}</b><span>{item.title}</span></div>
              <ul>{item.points.map((point) => <li key={point}><i/> {point}</li>)}</ul>
            </article>)}
          </div>
          <div className={styles.sharedNote}><span>ONE PARTNERSHIP</span><p>ร่วมกันกำหนด Use Case และขอบเขตการเชื่อมต่อให้เหมาะกับความต้องการของลูกค้าแต่ละราย</p></div>
        </section>

        <section className={styles.processSection} aria-labelledby="process-title">
          <div className={styles.sectionHeading}>
            <div><span className={styles.eyebrow}>THE JOURNEY · 5 STEPS</span><h2 id="process-title">เริ่มต้นไม่ซับซ้อน<br/><em>จากโอกาสสู่การใช้งานจริง</em></h2></div>
            <p>ทำงานเป็นขั้นตอนร่วมกัน เพื่อให้ทีมขาย ทีมเทคนิค และลูกค้าเห็นภาพเดียวกันก่อนเปิดให้บริการ</p>
          </div>
          <ol className={styles.steps}>
            {partnerSteps.map((step, index) => <li key={step.t}>
              <span className={styles.stepNumber}>0{index + 1}</span>
              <div className={styles.stepBody}><h3>{step.t}</h3><p>{step.d}</p></div>
              {index < partnerSteps.length - 1 && <span className={styles.stepArrow} aria-hidden="true">↗</span>}
            </li>)}
          </ol>
        </section>

        <section className={styles.revenueSection} aria-labelledby="revenue-title">
          <div className={styles.revenueIntro}>
            <span className={styles.eyebrow}>BUSINESS OPPORTUNITY</span>
            <h2 id="revenue-title">สร้างโอกาสรายได้<br/><em>ได้มากกว่าหนึ่งทาง</em></h2>
            <p>พาร์ทเนอร์สามารถต่อยอดรายได้จากบริการที่เกี่ยวข้องกับการติดตั้ง การใช้งาน และการดูแลลูกค้า โดยรายละเอียดขึ้นอยู่กับข้อตกลงและขอบเขตโครงการ</p>
          </div>
          <div className={styles.revenueList}>
            {revenueStreams.map(([title, detail], index) => <div className={styles.revenueItem} key={title}><span>0{index + 1}</span><div><strong>{title}</strong><small>{detail}</small></div><i aria-hidden="true">↗</i></div>)}
          </div>
        </section>

        <section className={styles.pricingSection} aria-labelledby="pricing-title">
          <div className={styles.pricingHeader}>
            <div><span className={styles.eyebrow}>PRICING · PROJECT BASED</span><h2 id="pricing-title">ราคาออกแบบตาม<br/><em>การใช้งานจริง</em></h2></div>
            <p>ไม่มีแพ็กเกจตายตัวในหน้านี้ ทีมงานจะประเมินราคาให้เหมาะกับปริมาณสายและความต้องการเชื่อมต่อของแต่ละธุรกิจ</p>
          </div>
          <div className={styles.pricingFactors}>
            <div><span>01</span><b>ปริมาณการใช้งาน</b><small>จำนวนคู่สายและแบบ 24/7 หรือ 12/7</small></div>
            <div><span>02</span><b>รูปแบบการให้บริการ</b><small>ช่วงเวลาและเงื่อนไขการรับสาย</small></div>
            <div><span>03</span><b>การเชื่อมต่อระบบ</b><small>Cloud PBX, API, CRM หรือฐานข้อมูล</small></div>
          </div>
          <div className={styles.pricingFoot}><span><i/> ประเมินขอบเขตและแจ้งค่าใช้จ่ายก่อนเริ่มงาน</span><a href="#partner-contact">ขอคำปรึกษาและประเมินราคา <b>↗</b></a></div>
        </section>

        <section className={styles.contactSection} id="partner-contact" aria-labelledby="contact-title">
          <div className={styles.contactCopy}><span className={styles.eyebrow}>LET'S BUILD A PARTNERSHIP</span><h2 id="contact-title">พร้อมต่อยอดโอกาส<br/><em>ไปกับ ITTS หรือยัง?</em></h2><p>พูดคุยกับทีม ITTS เพื่อวางแนวทางความร่วมมือและประเมินความเหมาะสมของโครงการ</p><a href="mailto:sales@itts.co.th" className={styles.contactButton}>ติดต่อทีมพาร์ทเนอร์ <span>↗</span></a></div>
          <div className={styles.contactDetails}>
            <div><span>EMAIL</span><a href="mailto:sales@itts.co.th">sales@itts.co.th</a></div>
            <div><span>PHONE</span><a href="tel:020169999">02-016-9999</a></div>
            <div><span>LINE</span><b>@cloudcallcenter</b></div>
            <p>IT Telecom Solution Co., Ltd.<br/>406/39 ถนนเลียบคลองสอง แขวงบางชัน<br/>เขตคลองสามวา กรุงเทพฯ 10510</p>
          </div>
          <div className={styles.contactMark} aria-hidden="true">ITTS✳</div>
        </section>
      </main>
    </div>
  );
}
