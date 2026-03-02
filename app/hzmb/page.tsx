import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: '港珠澳大橋接送 | Nova Taxi 新星的士車隊',
  description: '港珠澳大橋跨境接送服務。24小時預約，電話: +852 62858585。香港至澳門/珠海直通服務。',
  keywords: ['港珠澳大橋', '港珠澳大橋接送', '澳門接送', '珠海接送', '跨境直通', 'Nova Taxi'],
  openGraph: {
    title: '港珠澳大橋接送 | Nova Taxi 新星的士車隊',
    description: '港珠澳大橋跨境服務 - 24小時預約，電話: +852 62858585',
  },
};

export default function HZMBPage() {
  return (
    <>
      <Navbar />
      
      <section className="page-hero">
        <div className="container">
          <h1>🌉 港珠澳大橋接送</h1>
          <p>港珠澳大橋跨境服務 | 香港至澳門/珠海</p>
        </div>
      </section>

      <section className="pricing-section">
        <div className="container">
          <div className="pricing-table">
            <div className="pricing-header">
              <h2>港珠澳大橋 - 澳門</h2>
              <div className="price">$600<span> 起</span></div>
            </div>
            <div className="pricing-features">
              <ul>
                <li><span className="check-icon">✓</span> 香港來往澳門市區</li>
                <li><span className="check-icon">✓</span> 經港珠澳大橋，直通澳門</li>
                <li><span className="check-icon">✓</span> 覆蓋澳門半島、氹仔、路氹城</li>
                <li><span className="check-icon">✓</span> 24小時服務</li>
                <li><span className="check-icon">✓</span> 行李妥善照顧</li>
                <li><span className="check-icon">✓</span> 支援多種電子支付</li>
              </ul>
            </div>
          </div>

          <div className="pricing-table" style={{ marginTop: '2rem' }}>
            <div className="pricing-header">
              <h2>港珠澳大橋 - 珠海</h2>
              <div className="price">$700<span> 起</span></div>
            </div>
            <div className="pricing-features">
              <ul>
                <li><span className="check-icon">✓</span> 香港來往珠海市區</li>
                <li><span className="check-icon">✓</span> 經港珠澳大橋，直通珠海</li>
                <li><span className="check-icon">✓</span> 覆蓋珠海香洲區、金灣區等</li>
                <li><span className="check-icon">✓</span> 24小時服務</li>
                <li><span className="check-icon">✓</span> 適合旅客、商務人士</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container">
          <h2>立即預約港珠澳大橋接送</h2>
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