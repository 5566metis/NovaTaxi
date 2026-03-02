import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>Nova Taxi 新星的士車隊</h4>
            <ul>
              <li><Link href="/">首頁</Link></li>
              <li><Link href="/airport">機場接送</Link></li>
              <li><Link href="/shenzhen-bay">深圳灣口岸</Link></li>
              <li><Link href="/lok-ma-chau">落馬洲口岸</Link></li>
              <li><Link href="/hzmb">港珠澳大橋</Link></li>
            </ul>
          </div>

          <div>
            <h4>服務範圍</h4>
            <ul>
              <li><Link href="/tung-chung">東涌接送</Link></li>
              <li><Link href="/discount-85">85折的士</Link></li>
              <li><Link href="/jump-start">電召服務</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>聯絡我們</h4>
            <p>📞 電話: +852 62858585</p>
            <p>💬 WhatsApp: +852 66998895</p>
            <p>📍 地址: 香港國際機場一號停車場</p>
          </div>

          <div>
            <h4>付款方式</h4>
            <ul>
              <li>FPS 轉數快</li>
              <li>PayMe</li>
              <li>AlipayHK 支付寶</li>
              <li>WeChat Pay 微信支付</li>
              <li>八達通 Octopus</li>
              <li>信用卡 Credit Card</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Nova Taxi 新星的士車隊. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}