import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: '落馬洲口岸接送 | Nova Taxi 新星的士車隊',
  description: '落馬洲/皇崗口岸接送服務。24小時預約，電話: +852 62858585。24小時通關服務，香港至落馬洲直通。',
  keywords: ['落馬洲口岸', '皇崗口岸', '落馬洲接送', '跨境通的士', '24小時口岸接送', 'Nova Taxi'],
  openGraph: {
    title: '落馬洲口岸接送 | Nova Taxi 新星的士車隊',
    description: '落馬洲/皇崗口岸24小時直通服務 - 電話: +852 62858585',
  },
};

export default function LokMaChauPage() {
  return (
    <>
      <Navbar />
      
      <section className="page-hero">
        <div className="container">
          <h1>🚏 落馬洲口岸接送</h1>
          <p>落馬洲/皇崗口岸 24小時服務 | 深夜通關首選</p>
        </div>
      </section>

      <section className="pricing-section">
        <div className="container">
          <div className="pricing-table">
            <div className="pricing-header">
              <h2>落馬洲口岸 - 香港區域</h2>
              <div className="price">$380<span> 起</span></div>
            </div>
            <div className="pricing-features">
              <ul>
                <li><span className="check-icon">✓</span> 落馬洲/皇崗口岸來往香港島/九龍/新界</li>
                <li><span className="check-icon">✓</span> 24小時服務，深夜通關首選</li>
                <li><span className="check-icon">✓</span> 高速直通，無需轉車</li>
                <li><span className="check-icon">✓</span> 行李妥善照顧</li>
                <li><span className="check-icon">✓</span> 一口價收費，絕無隱藏費用</li>
                <li><span className="check-icon">✓</span> 支援多種電子支付</li>
              </ul>
            </div>
          </div>

          <div className="pricing-table" style={{ marginTop: '2rem' }}>
            <div className="pricing-header">
              <h2>落馬洲口岸 - 深圳市區</h2>
              <div className="price">$550<span> 起</span></div>
            </div>
            <div className="pricing-features">
              <ul>
                <li><span className="check-icon">✓</span> 落馬洲口岸來往深圳市區</li>
                <li><span className="check-icon">✓</span> 覆蓋深圳全市</li>
                <li><span className="check-icon">✓</span> 24小時隨時出發</li>
                <li><span className="check-icon">✓</span> 適合頻繁往返深港人士</li>
                <li><span className="check-icon">✓</span> 可預約長期用車服務</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container">
          <h2>立即預約落馬洲口岸接送</h2>
          <p>請致電或 WhatsApp 預約，提供日期、時間、上下車地點</p>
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