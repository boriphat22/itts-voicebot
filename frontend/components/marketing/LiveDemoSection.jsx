'use client';

import { useEffect, useState } from 'react';
import styles from './LiveDemoSection.module.css';
import { DEMO_SCENARIOS } from './data.js';

function ScenarioArtwork({ index }) {
  if (index === 0) return <svg viewBox="0 0 88 76" aria-hidden="true"><path d="M44 8 51 22 67 24 55 35 58 51 44 43 30 51 33 35 21 24 37 22Z"/><circle cx="44" cy="32" r="10"/><path d="M32 48 28 67 44 59 60 67 56 48"/></svg>;
  if (index === 1) return <svg viewBox="0 0 88 76" aria-hidden="true"><path d="M24 62V17a5 5 0 0 1 5-5h28a5 5 0 0 1 5 5v45Z"/><path d="M31 21h24v16H31zM62 25h5l7 8v19a5 5 0 0 1-10 0V42M35 48h16M35 55h10"/></svg>;
  return <svg viewBox="0 0 88 76" aria-hidden="true"><rect x="13" y="18" width="62" height="43" rx="8"/><path d="m16 24 28 21 28-21M16 56l20-17M72 56 52 39"/></svg>;
}

export default function LiveDemoSection() {
  const [activeScenario, setActiveScenario] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveScenario((current) => (current + 1) % DEMO_SCENARIOS.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [activeScenario]);

  const scenario = DEMO_SCENARIOS[activeScenario];

  return (
    <section className={styles.section} aria-labelledby="live-demo-title">
      <div className={styles.sectionGlow} aria-hidden="true" />
      <section className={styles.workflowShowcase} aria-labelledby="workflow-title">
        <div className={styles.workflowHeader}><div className={styles.workflowTitleGroup}>
          <span className={styles.workflowEyebrow}><i/> ITTS AI VOICEBOT · BUSINESS SOLUTION · HOW IT WORKS</span>
          <h3 id="workflow-title">เปลี่ยนทุกสายเรียกเข้า ให้เป็น<br/><em>บริการอัจฉริยะ</em></h3>
          <p>ระบบ AI Voicebot ที่ทำงานร่วมกับ Cloud Contact Center, ข้อมูลธุรกิจ และ CRM เชื่อมทุกขั้นตอนของการสื่อสารให้ทำงานร่วมกันเป็นระบบเดียว</p>
        </div></div>
        <div className={styles.workflowRail} aria-label="ลำดับการทำงานของระบบ">
          <div className={`${styles.workflowStep} ${styles.workflowStepDashed}`}><span className={styles.workflowStepNo}>01</span><span className={styles.workflowIcon}><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 7 9 13c1.4 13.2 13.8 25.6 27 27l6-6-9-8-5 5c-4.8-2.1-8.4-5.7-10.5-10.5l5-5Z"/></svg></span><b>ลูกค้าโทรเข้า</b><small>INBOUND CALL</small><span className={styles.workflowHint}>เริ่มต้นการติดต่อ</span></div>
          <span className={styles.workflowConnector}><i/></span>
          <div className={`${styles.workflowStep} ${styles.workflowStepDashed}`}><span className={styles.workflowStepNo}>02</span><span className={styles.workflowIcon}><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="9" width="32" height="30" rx="6"/><path d="M15 18h18M15 24h13M15 30h8"/></svg></span><b>ITTS Cloud PBX</b><small>SIP TRUNK · CALL ROUTING</small><span className={styles.workflowHint}>จัดการและส่งต่อสาย</span></div>
          <span className={styles.workflowConnector}><i/></span>
          <div className={`${styles.workflowStep} ${styles.workflowStepAI}`}><span className={styles.workflowStepNo}>03</span><span className={styles.workflowIcon}><svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 5 17 10v18L24 43 7 33V15Z"/><circle cx="18" cy="22" r="2"/><circle cx="30" cy="22" r="2"/><path d="M17 30c4 4 10 4 14 0"/></svg></span><b>น้องไอติม AI</b><small>STT · AI AGENT · TTS</small><span className={styles.workflowHint}>เข้าใจและโต้ตอบด้วยเสียง</span><span className={styles.aiCoreLabel}>AI CORE</span></div>
          <span className={styles.workflowConnector}><i/></span>
          <div className={`${styles.workflowStep} ${styles.workflowStepDashed}`}><span className={styles.workflowStepNo}>04</span><span className={styles.workflowIcon}><svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="12" rx="15" ry="6"/><path d="M9 12v12c0 3.3 6.7 6 15 6s15-2.7 15-6V12M9 24v12c0 3.3 6.7 6 15 6s15-2.7 15-6V24"/></svg></span><b>ข้อมูลธุรกิจ</b><small>API · CRM · DATABASE</small><span className={styles.workflowHint}>เรียกใช้ข้อมูลที่เกี่ยวข้อง</span></div>
          <span className={styles.workflowConnector}><i/></span>
          <div className={`${styles.workflowStep} ${styles.workflowStepDashed}`}><span className={styles.workflowStepNo}>05</span><span className={styles.workflowIcon}><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="11" width="34" height="26" rx="4"/><path d="m9 15 15 12 15-12M14 32h10"/></svg></span><b>ดำเนินงานต่อ</b><small>EMAIL · SUMMARY · TRANSFER</small><span className={styles.workflowHint}>ส่งผลลัพธ์ไปยังระบบที่เกี่ยวข้อง</span></div>
        </div>
        <div className={styles.workflowFooter}><span className={styles.workflowLive}><i/> WORKFLOW OVERVIEW</span><span>ตัวอย่าง Workflow · เชื่อมต่อระบบตาม Use Case ของแต่ละองค์กร</span></div>
      </section>

      <div className={styles.demo}>
        <header className={styles.demoHeader}>
          <div className={styles.demoHeading}><span className={styles.demoEyebrow}>ITTS · AI VOICE EXPERIENCE</span><h3 id="live-demo-title">หนึ่งระบบ <em>หลากหลายโซลูชัน</em></h3><p>น้องไอติมปรับบทสนทนาและการทำงานให้เหมาะกับโจทย์ของแต่ละธุรกิจ</p></div>
          <div className={styles.demoHeaderMeta}><span>ONE AI · MANY POSSIBILITIES</span><b>03</b><i>BUSINESS USE CASES</i></div>
        </header>

        <nav className={styles.showcaseTabs} aria-label="เลือกตัวอย่างธุรกิจ">
          {DEMO_SCENARIOS.map((item,index)=><button type="button" key={item.label} className={index===activeScenario?styles.showcaseTabActive:styles.showcaseTab} aria-pressed={index===activeScenario} onClick={()=>setActiveScenario(index)}>
            <span className={styles.showcaseTabNo}>0{index+1}</span><span className={styles.showcaseTabIcon}><ScenarioArtwork index={index}/></span><span className={styles.showcaseTabText}><b>{item.label}</b><small>{index===0?'MEMBER & LOYALTY':index===1?'REAL-TIME INFORMATION':'AUTOMATED EMAIL'}</small></span><span className={styles.showcaseTabArrow}>↗</span>
          </button>)}
        </nav>

        <div className={styles.showcaseStory}>
          <div className={styles.storyVisual}>
            <div className={styles.storyVisualTop}><span>MEET YOUR AI ASSISTANT</span><span>ITTS / VOICE CORE</span></div>
            <div className={styles.storyOrbScene} aria-hidden="true"><span className={styles.storyHalo}/><span className={styles.storyHaloInner}/><div className={styles.storyOrb}><img src="/itim-logo.webp" alt="โลโก้น้องไอติม" /></div><div className={styles.storyOrbitDot}/></div>
            <div className={styles.storyAssistant}><b>น้องไอติม</b><span>AI VOICE ASSISTANT</span></div>
            <div className={styles.storyWave} aria-hidden="true">{Array.from({length: 31},(_,i)=><i key={i} style={{'--bar-height':(8+(i*19)%32)+'px','--bar-delay':(i*-.075)+'s'}}/>)}</div>
            <div className={styles.storyVisualFoot}><span>LISTEN</span><i/><span>UNDERSTAND</span><i/><span>RESPOND</span></div>
          </div>
          <div className={styles.storyContent}>
            <div className={styles.storyChatPanel} key={activeScenario}>
              <div className={styles.storyKicker}><span>SCENARIO 0{activeScenario+1}</span><i> / BUSINESS IN ACTION</i></div>
              <h4 className={styles.storyChatTitle}>{scenario.label}</h4>
              <div className={styles.storyChatTopbar}><span className={styles.storyChatDots}><i/><i/><i/></span><span>CONVERSATION PREVIEW</span><span className={styles.storyChatSecure}>ITTS · AI</span></div>
              <div className={styles.storySummary}><span>BUSINESS SUMMARY</span><p>{scenario.summary}</p></div>
              <div className={styles.storyDivider}><span>ตัวอย่างบทสนทนา</span><span>{scenario.transcript.length} EXCHANGES</span></div>
              <div className={styles.storyConversation} aria-live="polite">
                {scenario.transcript.map(([speaker,message],index)=><div className={speaker==='bot'?styles.storyBot:styles.storyCustomer} key={index}>
                  <span className={styles.storySpeaker}>{speaker==='bot'?'IT · น้องไอติม':'CUSTOMER · ลูกค้า'}</span><p>{message}</p>
                </div>)}
              </div>
              <div className={styles.storyResult}><span>AFTER THE CALL</span><b>{scenario.tag}</b><p>{activeScenario===2?'จัดเตรียมข้อมูลและส่งอีเมล พร้อมบันทึกประวัติการติดต่อ':'สรุปผลการสนทนาและบันทึกข้อมูลลง CRM เพื่อให้ธุรกิจดำเนินงานต่อได้ทันที'}</p></div>
            </div>
          </div>
        </div>

        <div className={styles.capabilityShowcase}>
          <div className={styles.capabilityIntro}><span>WHAT MAKES IT WORK</span><h4>มากกว่าแค่การรับสาย<br/><em>คือการเข้าใจและลงมือทำ</em></h4></div>
          <div className={styles.capabilityFeature}><span>01 / STT</span><b>ฟังและเข้าใจ</b><p>แปลงเสียงพูดเป็นข้อความ พร้อมจับใจความและความต้องการของลูกค้า</p></div>
          <div className={styles.capabilityFeature}><span>02 / API</span><b>เชื่อมต่อข้อมูล</b><p>ดึงข้อมูลจากระบบธุรกิจ เช่น สมาชิก ราคา หรือฐานข้อมูลที่เกี่ยวข้อง</p></div>
          <div className={styles.capabilityFeature}><span>03 / TTS</span><b>ตอบกลับอย่างเป็นธรรมชาติ</b><p>สื่อสารด้วยเสียงภาษาไทย พร้อมส่งต่องานไปยังระบบปลายทาง</p></div>
        </div>
      </div>
    </section>
  );
}
