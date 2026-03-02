import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: '85折的士服務 | Nova Taxi 新星的士車隊',
  description: '全港首創85折的士服務。24小時預約，電話: +852 62858585。一口價85折，收費透明，絕不呃秤。',
  keywords: ['85折的士', '折扣的士', '平的士', '優惠的士', '85折優惠', 'Nova Taxi'],
  openGraph: {
    title: '85折的士服務 | Nova Taxi 新星的士車隊',
    description: '全港首創85折的士 - 24小時預約，電話: +852 62858585',
  },
};

export default function Discount85Page() {
  return (
    <>
      <Navbar />
      
      <section className="page-hero">
        <div className="container">
          <h1>💰 85折的士服務</h1>
          <p>全港首創 | 一口價85折 | 收費透明</p>
        </div>
      </section>

      <section className="pricing-section">
        <div className="container">
          <div className="pricing-table">
            <div className="pricing-header" style={{ background: 'var(--primary)' }}>
              <h2>85折的士 - 預約優惠</h2>
              <div className="price">85<span>折</span></div>
            </div>
            <div className="pricing-features">
              <ul>
                <li><span className="check-icon">✓</span> 全港首次推出85折優惠</li>
                <li><span className="check-icon">✓</span> 預約即享85折優惠</li>
                <li><span className="check-icon">✓</span> 一口價收費，絕不呃秤</li>
                <li><span className="check-icon">✓</span> 收費透明，預先報價</li>
                <li><span className="check-icon">✓</span> 24小時服務</li>
                <li><span className="check-icon">✓</span> 支援 FPS、PayMe、AlipayHK、WeChat Pay、八達通、信用卡</li>
              </ul>
            </div>
          </div>

          <div style={{ marginTop: '3rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>如何享有85折優惠？</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div style={{ padding: '1.5rem', background: 'var(--white)', borderRadius: '1rem', boxShadow: 'var(--shadow)' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📱</div>
                <h4 style={{ marginBottom: '0.5rem' }}>步驟一：預約</h4>
                <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>致電或 WhatsApp 預約用車</p>
              </div>
              <div style={{ padding: '1.5rem', background: 'var(--white)', borderRadius: '1rem', boxShadow: 'var(--shadow)' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💰</div>
                <h4 style={{ marginBottom: '0.5rem' }}>步驟二：報價</h4>
                <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>我們會提供85折一口價</p>
              </div>
              <div style={{ padding: '1.5rem', background: 'var(--white)', borderRadius: '1rem', boxShadow: 'var(--shadow)' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🚕</div>
                <h4 style={{ marginBottom: '0.5rem' }}>步驟三：出發</h4>
                <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>享用85折優惠出發</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container">
          <h2>立即預約 85折的士</h2>
          <p>請致電或 WhatsApp 預約，享有85折優惠</p>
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