import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: '機場接送服務 | Nova Taxi 新星的士車隊',
  description: '香港國際機場專業接送服務。24小時預約，電話: +852 62858585。機場接送至市區、酒店、住宅，一口價收費。支援多種電子支付。',
  keywords: ['機場接送', '香港機場接送', '機場的士', '機場接送服務', '機場接機', '機場送機', 'Nova Taxi'],
  openGraph: {
    title: '機場接送服務 | Nova Taxi 新星的士車隊',
    description: '香港國際機場專業接送服務 - 24小時預約，電話: +852 62858585',
  },
};

export default function AirportPage() {
  return (
    <>
      <Navbar />
      
      <section className="page-hero">
        <div className="container">
          <h1>✈️ 機場接送服務</h1>
          <p>香港國際機場專業接送 | 24小時服務 | 一口價收費</p>
        </div>
      </section>

      <section className="pricing-section">
        <div className="container">
          <div className="pricing-table">
            <div className="pricing-header">
              <h2>機場接送 - 市區</h2>
              <div className="price">$150<span> 起</span></div>
            </div>
            <div className="pricing-features">
              <ul>
                <li><span className="check-icon">✓</span> 香港國際機場來往香港島/九龍/新界</li>
                <li><span className="check-icon">✓</span> 專業司機機場等候接機</li>
                <li><span className="check-icon">✓</span> 免費等候時間 60 分鐘</li>
                <li><span className="check-icon">✓</span> 支援航班延誤調整接送時間</li>
                <li><span className="check-icon">✓</span> 一口價收費，絕無隱藏費用</li>
                <li><span className="check-icon">✓</span> 支援 FPS、PayMe、AlipayHK、WeChat Pay、八達通、信用卡</li>
              </ul>
            </div>
          </div>

          <div className="pricing-table" style={{ marginTop: '2rem' }}>
            <div className="pricing-header">
              <h2>機場接送 - 酒店</h2>
              <div className="price">$180<span> 起</span></div>
            </div>
            <div className="pricing-features">
              <ul>
                <li><span className="check-icon">✓</span> 機場來往全港酒店接送</li>
                <li><span className="check-icon">✓</span> 覆蓋香港島、九龍、新界所有酒店</li>
                <li><span className="check-icon">✓</span> 適合旅客、商務人士</li>
                <li><span className="check-icon">✓</span> 支援跨境接送服務</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container">
          <h2>立即預約機場接送</h2>
          <p>請致電或 WhatsApp 預約，提供航班資料及目的地</p>
          <div className="contact-cta-buttons">
            <a href="tel:+85262858585" className="btn btn-white">
              📞 致電: +852 62858585
            </a>
            <a href="https://wa.me/85266998895" className="btn btn-outline">
              💬 WhatsApp: +852 66998895
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}