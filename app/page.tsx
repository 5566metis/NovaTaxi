import type { Metadata } from 'next';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ServiceCard from './components/ServiceCard';

export const metadata: Metadata = {
  title: 'Nova Taxi 新星的士車隊 | 香港的士服務',
  description: '新星的士車隊 - 香港專業的士服務。24小時預約電話: +852 62858585。一口價服務、機場接送、85折的士。支援FPS、PayMe、AlipayHK、WeChat Pay、八達通、信用卡付款。',
  keywords: ['香港的士', '的士預約', '新星的士', 'Nova Taxi', '機場接送', '一口價的士', '85折的士', '香港的士服務', '紅的士', '綠的士', '電召的士'],
  openGraph: {
    title: 'Nova Taxi 新星的士車隊 | 香港專業的士服務',
    description: '24小時的士預約，電話: +852 62858585 | 一口價、機場接送、85折的士',
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>
            Nova <span>Taxi</span> 新星的士車隊
          </h1>
          <p>香港專業的士服務 | 24小時預約 | 一口價 | 機場接送</p>
          <div className="hero-cta">
            <a href="tel:+85262858585" className="btn btn-primary">
              致電預約
            </a>
            <a href="https://wa.me/85266998895" className="btn btn-secondary">
              WhatsApp 查詢
            </a>
          </div>
          <div className="hero-contact">
            <div className="contact-item">
              <span>📞</span> +852 62858585
            </div>
            <div className="contact-item">
              <span>💬</span> +852 66998895
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <div className="section-header">
            <h2>我們的服務</h2>
            <p>專業的士服務，覆蓋香港各區，機場接送，一口價收費</p>
          </div>

          <div className="services-grid">
            <ServiceCard
              icon="✈️"
              title="機場接送"
              description="香港國際機場專業接送服務，無論是抵港或離港，我們都會準時等候"
              price="$150"
              priceUnit="起"
              href="/airport"
            />
            <ServiceCard
              icon="🚏"
              title="深圳灣口岸"
              description="深圳灣口岸一站式接送服務，快速通關，直達目的地"
              price="$350"
              priceUnit="起"
              href="/shenzhen-bay"
            />
            <ServiceCard
              icon="🚏"
              title="落馬洲口岸"
              description="落馬洲皇崗口岸直通服務，24小時運作，方便快捷"
              price="$380"
              priceUnit="起"
              href="/lok-ma-chau"
            />
            <ServiceCard
              icon="🌉"
              title="港珠澳大橋"
              description="港珠澳大橋跨境服務，香港至澳門/珠海首選"
              price="$500"
              priceUnit="起"
              href="/hzmb"
            />
            <ServiceCard
              icon="🏨"
              title="東涌接送"
              description="東涌酒店、迪士尼樂園、昂坪360等景點接送服務"
              price="$120"
              priceUnit="起"
              href="/tung-chung"
            />
            <ServiceCard
              icon="💰"
              title="85折的士"
              description="全港首創85折優惠的士服務，收費透明，絕不呃秤"
              tag="熱門"
              href="/discount-85"
            />
            <ServiceCard
              icon="📱"
              title="電召服務"
              description="一鍵召車，司機即時接單，實時追蹤，安全可靠"
              href="/jump-start"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>為什麼選擇 Nova Taxi？</h2>
            <p>專業服務，信心保證</p>
          </div>

          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">⏰</div>
              <h3>24小時服務</h3>
              <p>全天候24小時預約，隨時隨地為您服務</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💰</div>
              <h3>一口價收費</h3>
              <p>明碼實價，絕無隱藏收費，安心乘坐</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💳</div>
              <h3>多元支付</h3>
              <p>支援FPS、PayMe、AlipayHK、WeChat Pay、八達通、信用卡</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">⭐</div>
              <h3>專業司機</h3>
              <p>經驗豐富的司機團隊，服務態度一流</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="contact-cta">
        <div className="container">
          <h2>立即預約</h2>
          <p>致電或 WhatsApp 我們的客戶服務團隊</p>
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