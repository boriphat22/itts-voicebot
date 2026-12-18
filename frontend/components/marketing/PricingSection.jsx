
export default function PricingSection() {
 return (
<section className="lp-section lp-pricing-section" aria-labelledby="pricing-title">
        <div className="lp-pricing-heading">
          <div>
            <span className="eyebrow">PRICING</span>
            <h2 id="pricing-title" className="lp-h2">แพ็กเกจและราคา</h2>
            <p>รายละเอียดราคาจะแจ้งเพิ่มเติม ตามปริมาณสายและขอบเขตการเชื่อมต่อ</p>
          </div>
          <div className="lp-pricing-heading-note"><span className="lp-live-dot" /> แจ้งค่าใช้จ่ายครบก่อนเริ่มงาน</div>
        </div>
        <div className="lp-price-placeholder">พื้นที่สำหรับใส่ตารางราคา</div>
        <div className="lp-pricing-assurances">
          <div><span className="lp-assurance-mark">01</span><p><strong>คิดตามการใช้งานจริง</strong><small>คำนวณจากจำนวนนาทีที่ น้องไอติม รับสาย</small></p></div>
          <div><span className="lp-assurance-mark">02</span><p><strong>สัญญายืดหยุ่น</strong><small>คุยระยะเวลาและปริมาณนาทีให้เหมาะกับธุรกิจ</small></p></div>
          <div><span className="lp-assurance-mark">03</span><p><strong>เชื่อมต่อผ่าน API</strong><small>ขอบเขตการเชื่อมต่อ CRM และระบบสมาชิก สรุปร่วมกับทีมเทคนิค</small></p></div>
        </div>
      </section>
 );
}
