import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: '電召服務 | Nova Taxi 新星的士車隊',
  description: '的士電召服務。24小時預約，電話: +852 62858585。一鍵召車，司機即時接單，實時追蹤。',
  keywords: ['電召的士', '召車服務', '預約的士', 'call的士', 'App的士', 'Nova Taxi'],
  openGraph: {
    title: '電召服務 | Nova Taxi 新星的士車隊',
    description: '一鍵召車，司機即時接單 - 電話: +852 62858585',
  },
};

export default function JumpStartPage() {
  return (
    <>
      <Navbar />
      
      <section className="page-hero">
        <div className="container">
          <h1>📱 電召服務</h1>
          <p>一鍵召車 | 司機即時接單 | 實時追蹤</p>
        </div>
      </section>

      <section className="pricing-section">
        <div className="container">
          <div className="section-header">
            <h2>如何電召 Nova Taxi？</h2>
            <p>簡單三步，輕鬆叫車</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
            <div style={{ padding: '2rem', background: 'var(--white)', borderRadius: '1rem', boxShadow: 'var(--shadow)', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem', color: 'var(--white)' }}>📞</div>
              <h3 style={{ marginBottom: '0.75rem' }}>致電預約</h3>
              <p style={{ color: 'var(--gray-600)' }}>致電 +852 62858585 或 WhatsApp +852 66998895 預約用車</p>
            </div>

            <div style={{ padding: '2rem', background: 'var(--white)', borderRadius: '1rem', boxShadow: 'var(--shadow)', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem', color: 'var(--white)' }}>📍</div>
              <h3 style={{ marginBottom: '0.75rem' }}>提供資料</h3>
              <p style={{ color: 'var(--gray-600)' }}>告訴我們上車地點、目的地、出發時間</p>
            </div>

            <div style={{ padding: '2rem', background: 'var(--white)', borderRadius: '1rem', boxShadow: 'var(--shadow)', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem', color: 'var(--white)' }}>🚕</div>
              <h3 style={{ marginBottom: '0.75rem' }}>等候接送</h3>
              <p style={{ color: 'var(--gray-600)' }}>司機會準時到達上車地點，準備出發</p>
            </div>
          </div>

          <div style={{ marginTop: '4rem' }}>
            <h3 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: '1rem' }}>電召服務範圍</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
              <div style={{ padding: '1.5rem', background: 'var(--gray-100)', borderRadius: '0.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🏙️</div>
                <h4>市區接送</h4>
              </div>
              <div style={{ padding: '1.5rem', background: 'var(--gray-100)', borderRadius: '0.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>✈️</div>
                <h4>機場接送</h4>
              </div>
              <div style={{ padding: '1.5rem', background: 'var(--gray-100)', borderRadius: '0.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🏨</div>
                <h4>酒店接送</h4>
              </div>
              <div style={{ padding: '1.5rem', background: 'var(--gray-100)', borderRadius: '0.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🌉</div>
                <h4>跨境接送</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container">
          <h2>立即電召 Nova Taxi</h2>
          <p>致電或 WhatsApp 我們，一鍵召車</p>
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