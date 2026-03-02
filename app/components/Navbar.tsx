import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-inner">
          <Link href="/" className="logo">
            Nova <span>Taxi</span>
          </Link>
          
          <ul className="nav-links">
            <li><Link href="/">首頁</Link></li>
            <li><Link href="/airport">機場接送</Link></li>
            <li><Link href="/discount-85">85折的士</Link></li>
            <li><Link href="/jump-start">電召服務</Link></li>
          </ul>

          <div className="nav-actions">
            <a href="tel:+85262858585" className="btn btn-primary">
              致電預約
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}