import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: '東涌接送服務 | Nova Taxi 新星的士車隊',
  description: '東涌接送服務。24小時預約，電話: +852 62858585。東涌酒店、迪士尼樂園、昂坪360接送。',
  keywords: ['東涌接送', '迪士尼接送', '昂坪360接送', '東涌的士', '大嶼山的士', 'Nova Taxi'],
  openGraph: {
    title: '東涌接送服務 | Nova Taxi 新星的士車隊',
    description: '東涌、迪士尼、昂坪360接送服務 - 電話: +852 62858585',
  },
};

export default function TungChungPage() {
  return (
    <>
      <Navbar />
      
      <section className="page-hero">
        <div className="container">
          <h1>🏨 東涌接送服務</h1>
          <p>東涌、迪士尼樂園、昂坪360 | 酒店接送 | 景點接送</p>
        </div>
      </section>

      <section className="pricing-section">
        <div className="container">
          <div className="pricing-table">
            <div className="pricing-header">
              <h2>東涌市區/酒店</h2>
              <div className="price">$120<span> 起</span></div>
            </div>
            <div className="pricing-features">
              <ul>
                <li><span className="check-icon">✓</span> 香港各區來往東涌</li>
                <li><span className="check-icon">✓</span> 東涌所有酒店接送</li>
                <li><span className="check-icon">✓</span> 24小時服務</li>
                <li><span className="check-icon">✓</span> 適合機場旅客</li>
                <li><span className="check-icon">✓</span> 一口價收費</li>
              </ul>
            </div>
          </div>

          <div className="pricing-table" style={{ marginTop: '2rem' }}>
            <div className="pricing-header">
              <h2>迪士尼樂園</h2>
              <div className="price">$150<span> 起</span></div>
            </div>
            <div className="pricing-features">
              <ul>
                <li><span className="check-icon">✓</span> 香港各區來往迪士尼樂園</li>
                <li><span className="check-icon">✓</span> 迪士尼主題酒店接送</li>
                <li><span className="check-icon">✓</span> 適合家庭出遊</li>
                <li><span className="check-icon">✓</span> 24小時服務</li>
                <li><span className="check-icon">✓</span> 可預約包車服務</li>
              </ul>
            </div>
          </div>

          <div className="pricing-table" style={{ marginTop: '2rem' }}>
            <div className="pricing-header">
              <h2>昂坪360/天壇大佛</h2>
              <div className="price">$180<span> 起</span></div>
            </div>
            <div className="pricing-features">
              <ul>
                <li><span className="check-icon">✓</span> 香港各區來往昂坪</li>
                <li><span className="check-icon">✓</span> 昂坪360纜車站接送</li>
                <li><span className="check-icon">✓</span> 天壇大佛、寶蓮禪寺接送</li>
                <li><span className="check-icon">✓</span> 適合旅客觀光</li>
                <li><span className="check-icon">✓</span> 可預約半天/全天包車</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container">
          <h2>立即預約東涌接送</h2>
          <p>請致電或 WhatsApp 預約，提供日期、時間、目的地</p>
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