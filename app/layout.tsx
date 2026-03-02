import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://novataxi.org'),
  title: {
    default: 'Nova Taxi 新星的士車隊 | 香港的士服務',
    template: '%s | Nova Taxi 新星的士車隊',
  },
  description: '新星的士車隊 - 香港專業的士服務。24小時預約電話: +852 62858585。一口價服務、機場接送、85折的士。支援FPS、PayMe、AlipayHK、WeChat Pay、八達通、信用卡付款。',
  keywords: ['香港的士', '的士預約', '新星的士', 'Nova Taxi', '機場接送', '一口價的士', '85折的士', '香港的士服務', '紅的士', '綠的士', '電召的士'],
  authors: [{ name: 'Nova Taxi Service' }],
  creator: 'Nova Taxi Service',
  publisher: 'Nova Taxi Service',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_HK',
    alternateLocale: 'en_HK',
    url: 'https://novataxi.org',
    siteName: 'Nova Taxi 新星的士車隊',
    title: 'Nova Taxi 新星的士車隊 | 香港專業的士服務',
    description: '香港專業的士服務 - 24小時預約，電話: +852 62858585。一口價、機場接送、85折的士。支援多種電子支付。',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Nova Taxi 新星的士車隊',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nova Taxi 新星的士車隊 | 香港的士服務',
    description: '24小時的士預約 - 電話: +852 62858585 | WhatsApp: +852 66998895',
    images: ['/og-image.png'],
    creator: '@novataxi',
  },
  alternates: {
    canonical: 'https://novataxi.org',
    languages: {
      'zh-HK': 'https://novataxi.org',
      'en-HK': 'https://novataxi.org/en',
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-HK">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Nova Taxi 新星的士車隊',
              alternateName: 'Nova Taxi Service',
              description: '香港專業的士服務，提供24小時預約、一口價、機場接送服務',
              url: 'https://novataxi.org',
              telephone: '+852-62858585',
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  telephone: '+852-62858585',
                  contactType: 'customer service',
                  availableLanguage: ['Chinese', 'English'],
                  hoursAvailable: {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                    opens: '00:00',
                    closes: '23:59',
                  },
                },
                {
                  '@type': 'ContactPoint',
                  telephone: '+852-66998895',
                  contactType: 'WhatsApp',
                  availableLanguage: ['Chinese', 'English'],
                },
              ],
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'HK',
                addressRegion: 'Hong Kong',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 22.3193,
                longitude: 114.1694,
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                  opens: '00:00',
                  closes: '23:59',
                },
              ],
              priceRange: '$$',
              paymentAccepted: ['FPS', 'PayMe', 'AlipayHK', 'WeChat Pay', 'Octopus', 'Credit Card'],
              areaServed: {
                '@type': 'Place',
                name: '香港島、九龍、新界',
              },
              serviceType: ['Taxi Service', 'Airport Transfer', 'Flat Rate', 'Discount Taxi'],
            }),
          }}
        />
        <link rel="alternate" hrefLang="zh-HK" href="https://novataxi.org" />
        <link rel="alternate" hrefLang="en" href="https://novataxi.org/en" />
      </head>
      <body>{children}</body>
    </html>
  );
}
