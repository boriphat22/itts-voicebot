const VOLUME_TIERS = [
  { lines: 1, discount: 0 },
  { lines: 5, discount: 5 },
  { lines: 10, discount: 10 },
  { lines: 50, discount: 30 },
  { lines: 100, discount: 50, best: true },
];
const priceFor = (base, tier) => Math.round(base * tier.lines * (100 - tier.discount) / 100).toLocaleString('en-US');

export default function PricingSection() {
  return (
    <section className="lp-section lp-pricing-section" aria-labelledby="pricing-title">
      <div className="lp-pricing-heading">
        <div>
          <span className="eyebrow">PRICING</span>
          <h2 id="pricing-title" className="lp-h2">แพ็กเกจและราคา</h2>
          <p>คิดราคาต่อคู่สายต่อเดือน ยิ่งใช้จำนวนคู่สายมาก ยิ่งได้ส่วนลดมากขึ้น</p>
        </div>
        <div className="lp-pricing-heading-note"><span className="lp-live-dot" /> ราคายังไม่รวม VAT 7%</div>
      </div>
      <div className="lp-vd">
        <div className="lp-vd-bars" aria-hidden="true">
          {VOLUME_TIERS.slice(1).map((tier) => (
            <div key={tier.lines} className={`lp-vd-col${tier.best ? ' is-best' : ''}`}>
              {tier.best && <span className="lp-vd-badge">คุ้มสุด</span>}
              <strong>-{tier.discount}%</strong>
              <span className="lp-vd-bar" style={{ height: `${tier.discount * 2.6 + 12}px` }} />
              <b>{tier.lines} คู่สาย</b>
            </div>
          ))}
        </div>
        <div className="lp-vd-table-wrap">
          <table className="lp-vd-table">
            <caption>ราคาต่อเดือนตามจำนวนคู่สาย</caption>
            <thead>
              <tr><th scope="col">คู่สาย</th><th scope="col">ส่วนลด</th><th scope="col">AI Agent 24/7 (บาท/เดือน)</th><th scope="col">AI Agent 12/7 (บาท/เดือน)</th></tr>
            </thead>
            <tbody>
              {VOLUME_TIERS.map((tier) => (
                <tr key={tier.lines} className={tier.best ? 'is-best' : undefined}>
                  <th scope="row">{tier.lines} คู่สาย</th>
                  <td className="lp-vd-off">{tier.discount ? `-${tier.discount}%` : '-'}</td>
                  <td>{priceFor(30000, tier)} ฿</td>
                  <td>{priceFor(20000, tier)} ฿</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="lp-vd-note">ราคายังไม่รวม VAT 7% · ส่วนลดคิดจากราคาฐาน 24/7 = 30,000 บาท/คู่สาย/เดือน และ 12/7 = 20,000 บาท/คู่สาย/เดือน</p>
      </div>
      <div className="lp-pricing-assurances">
        <div><span className="lp-assurance-mark">01</span><p><strong>คิดตามจำนวนคู่สาย</strong><small>เลือกเปิด 24 ชม. ทุกวัน (24/7) หรือ 12 ชม. ทุกวัน (12/7)</small></p></div>
        <div><span className="lp-assurance-mark">02</span><p><strong>ส่วนลดขั้นบันได</strong><small>5 คู่สายลด 5% ไปจนถึง 100 คู่สายลด 50%</small></p></div>
        <div><span className="lp-assurance-mark">03</span><p><strong>เชื่อมต่อผ่าน API</strong><small>ขอบเขตการเชื่อมต่อ CRM และระบบสมาชิก สรุปร่วมกับทีมเทคนิค</small></p></div>
      </div>
    </section>
  );
}
