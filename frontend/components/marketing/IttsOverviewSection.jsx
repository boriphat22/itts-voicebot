import styles from './IttsOverviewSection.module.css';

function ServiceIcon({ type }) {
  if (type === 'contact') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 12a5 5 0 0 1 5-5h20a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H23l-9 7v-7a5 5 0 0 1-5-5Z"/><path d="M16 17h16M16 23h11"/></svg>;
  if (type === 'cloud') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 35h21a8 8 0 0 0 1-16 12 12 0 0 0-23-2 9 9 0 0 0 1 18Z"/><path d="M24 19v15m-6-6 6 6 6-6"/></svg>;
  return <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="9" width="32" height="30" rx="6"/><path d="M15 17h18M15 24h18M15 31h10M32 29l3 3 5-6"/></svg>;
}

const milestones = [
  { year: '2549', phase: 'THE BEGINNING', title: 'จุดเริ่มต้น', detail: 'เริ่มต้นจากงานระบบโทรศัพท์และ Telecom Network วางรากฐานความเชี่ยวชาญด้านการสื่อสาร', mark: '01' },
  { year: '2553', phase: 'COMPANY ESTABLISHED', title: 'ก่อตั้ง ITTS', detail: 'ก่อตั้ง บริษัท ไอที เทเลคอม โซลูชั่น จำกัด ต่อยอดสู่ระบบ Call Center และ Contact Center', mark: '02' },
  { year: 'ปัจจุบัน', phase: 'LICENSED TELECOM PROVIDER', title: 'เชื่อมต่ออนาคต', detail: 'ผู้ให้บริการโทรคมนาคมที่ได้รับใบอนุญาตจาก กสทช. พร้อมโซลูชัน Cloud สำหรับองค์กร', mark: '03' },
];

const clientLogos = [
  { name: 'True Business', src: '/client-logos/logo-true-business.webp' },
  { name: '3BB', src: '/client-logos/logo-3bb.webp' },
  { name: 'การประปาส่วนภูมิภาค', src: '/client-logos/logo-pwa.webp' },
  { name: 'สายด่วน 1663', src: '/client-logos/logo-1663-hotline.webp' },
  { name: 'สายด่วน 1413', src: '/client-logos/logo-1413-hotline.webp' },
  { name: 'CARSOME', src: '/client-logos/logo-carsome.webp' },
  { name: 'Unicharm', src: '/client-logos/logo-unicharm.webp' },
  { name: 'Real Asset', src: '/client-logos/logo-real-asset.webp' },
  { name: 'AQ Estate', src: '/client-logos/logo-aq-estate.webp' },
  { name: 'Panda Motor', src: '/client-logos/logo-panda-motor.webp' },
  { name: 'ADT Online', src: '/client-logos/logo-adt-online.webp' },
  { name: 'I-AGREX', src: '/client-logos/logo-iagrex.webp' },
];

export default function IttsOverviewSection({ facts, services }) {
  const featuredServices = [
    { title: 'Cloud Contact Center', detail: 'บริหารจัดการสายสนทนาและทีมบริการลูกค้าในระบบเดียว', type: 'contact', code: '01 / CUSTOMER EXPERIENCE' },
    { title: 'Cloud PBX & IP PBX', detail: 'ระบบโทรศัพท์องค์กรที่ยืดหยุ่น เชื่อมต่อการสื่อสารได้ทุกที่', type: 'cloud', code: '02 / BUSINESS COMMUNICATION' },
    { title: 'Cloud CRM & Integration', detail: 'เชื่อมข้อมูลลูกค้าและระบบงาน เพื่อให้ทุกการติดต่อมีบริบท', type: 'data', code: '03 / CONNECTED WORKFLOW' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.ambient} aria-hidden="true"><span/><span/><span/></div>
      <div className={styles.container}>
        <section className={styles.introSection} aria-labelledby="itts-title">
          <div className={styles.introEyebrow}><i/> ABOUT ITTS <span>·</span> YOUR COMMUNICATION PARTNER</div>
            <div className={styles.introMain}>
              <div className={styles.introCopy}>
                <h1 id="itts-title">ทุกการสื่อสาร<br/><em>คือโอกาสของธุรกิจ</em></h1>
                <p className={styles.heroLead}>IT Telecom Solution คือพันธมิตรด้านระบบสื่อสารธุรกิจ ที่ช่วยให้องค์กรเชื่อมต่อกับลูกค้าและทีมงานได้อย่างมีประสิทธิภาพ ด้วยโซลูชันที่ทำงานร่วมกันได้ในระบบเดียว</p>
                <div className={styles.companyFoot}>
                  <span>IT TELECOM SOLUTION CO., LTD.</span><i/><span>EST. 2006</span>
                </div>
              </div>
              <div className={styles.factGrid} aria-label="จุดเด่นและความน่าเชื่อถือของ ITTS">
                {facts.map((fact, index) => <div className={styles.fact} key={fact.label}>
                  <span className={styles.factIndex}>0{index + 1}</span>
                  <strong>{fact.value}</strong>
                  <small>{fact.label}</small>
                </div>)}
              </div>
            </div>
        </section>

        <section className={styles.clientsSection} aria-labelledby="clients-title">
          <div className={styles.clientsIntro}>
            <span className={styles.sectionEyebrow}>TRUSTED BY ORGANIZATIONS</span>
            <h2 id="clients-title">ความไว้วางใจ <em>ที่เราได้รับ</em></h2>
          </div>
          <div className={styles.clientLogoGrid}>
            {clientLogos.map((client, index) => <div className={styles.clientLogo} key={client.name}>
              <span className={styles.clientNumber}>{String(index + 1).padStart(2, '0')}</span>
              <img src={client.src} alt={'โลโก้ ' + client.name} loading="lazy"/>
            </div>)}
          </div>
        </section>

        <section className={styles.storySection} aria-labelledby="story-title">
          <div className={styles.sectionHeading}>
            <div><span className={styles.sectionEyebrow}>OUR JOURNEY · BUILT ON EXPERIENCE</span><h2 id="story-title">ประสบการณ์ที่เติบโต<br/><em>ไปพร้อมกับเทคโนโลยี</em></h2></div>
            <p>จากจุดเริ่มต้นของงานระบบโทรศัพท์ สู่การเป็นผู้ให้บริการโซลูชันสื่อสารสำหรับองค์กร พร้อมพัฒนาต่อไปกับความต้องการของธุรกิจยุคดิจิทัล</p>
          </div>
          <div className={styles.journey}>
            <div className={styles.journeyTrack} aria-hidden="true"><span/><span/><span/></div>
            {milestones.map((item, index) => <article className={styles.journeyStep} key={item.year}>
              <div className={styles.journeyStepHead}><span>{item.mark}</span><i/></div>
              <div className={styles.journeyYear}>{item.year}</div>
              <span className={styles.journeyPhase}>{item.phase}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              {index === 2 && <div className={styles.journeyBadge}>NBTC LICENSED <b>✓</b></div>}
            </article>)}
          </div>
        </section>

        <section className={styles.servicesSection} aria-labelledby="services-title">
          <div className={styles.sectionHeading}>
            <div><span className={styles.sectionEyebrow}>WHAT WE DO · BUSINESS SOLUTIONS</span><h2 id="services-title">โซลูชันที่ทำงานร่วมกัน<br/><em>เพื่อทุกการสื่อสาร</em></h2></div>
            <p>ครบทั้งระบบรับสาย ระบบโทรศัพท์ และการเชื่อมต่อข้อมูล ให้ ITTS เป็นศูนย์กลางการดูแลระบบสื่อสารขององค์กร</p>
          </div>
          <div className={styles.serviceGrid}>
            {featuredServices.map((service) => <article className={styles.serviceCard} key={service.title}><div className={styles.serviceCardTop}><span>{service.code}</span><b>↗</b></div><div className={styles.serviceIcon}><ServiceIcon type={service.type}/></div><h3>{service.title}</h3><p>{service.detail}</p><div className={styles.serviceCardFoot}><span>ITTS SOLUTION</span><i/></div></article>)}
          </div>
          <div className={styles.serviceExtras}><span>MORE CAPABILITIES</span><div>{services.map((service) => <span key={service}>{service}</span>)}</div></div>
        </section>

      </div>
    </div>
  );
}
