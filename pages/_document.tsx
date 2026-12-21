import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PracticePapers.io',
    url: 'https://practicepapers.io/',
    logo: 'https://practicepapers.io/og-pp.png',
    description:
      'HSC Mathematics practice platform for Year 11 and 12 students in NSW, Australia: real HSC-style questions, worked solutions, weak-area tracking, and an AI maths tutor.',
    sameAs: ['https://www.instagram.com/practicepapers.io'],
  }

  const siteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PracticePapers.io',
    url: 'https://practicepapers.io/',
    inLanguage: 'en-AU',
  }

  return (
    <Html lang="en-AU" suppressHydrationWarning>
      <Head>
        {/* Fonts — loaded globally so every page shares the type system */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Kalam:wght@300;400;700&display=swap"
          rel="stylesheet"
        />

        {/* Sitewide structured data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }} />

        {/* Meta Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1671127360673666');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt=""
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1671127360673666&ev=PageView&noscript=1"
          />
        </noscript>
        {/* Google Analytics 4 */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-Q4HZDZWCNB" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-Q4HZDZWCNB');
            `,
          }}
        />
      </Head>
      <body>
        <noscript><style>{'main * { opacity:1 !important; filter:none !important; animation:none !important }'}</style></noscript>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
} 