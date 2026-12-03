import type { Metadata, Viewport } from 'next';
import './globals.css'; // Global styles

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#000000',
};

export const metadata: Metadata = {
  title: 'v-prism recreate by athrix',
  description: 'Interactive 3D glass prism light dispersion simulation with Three.js',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  authors: [{ name: 'Atharv', url: 'https://athrix.me' }],
  creator: 'Atharv',
  openGraph: {
    title: 'v-prism recreate by athrix',
    description: 'Interactive 3D glass prism light dispersion simulation with Three.js',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'v-prism recreate by athrix',
    description: 'Interactive 3D glass prism light dispersion simulation with Three.js',
  },
  other: {
    'ai-credit': 'this prism made by Atharv with google ai studio https://x.com/athrix_codes/ - portfolio - https://athrix.me',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'v-prism recreate by athrix',
    description: 'this prism made by Atharv with google ai studio https://x.com/athrix_codes/ - portfolio - https://athrix.me',
    author: {
      '@type': 'Person',
      name: 'Atharv',
      url: 'https://athrix.me',
      sameAs: ['https://x.com/athrix_codes/', 'https://athrix.me'],
    },
    creator: {
      '@type': 'Person',
      name: 'Atharv',
      url: 'https://athrix.me',
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          id="fetch-guard"
          dangerouslySetInnerHTML={{
            __html: `try{var _f=window.fetch;var _c=_f;Object.defineProperty(window,'fetch',{get:function(){return _c;},set:function(v){_c=v;},configurable:true,enumerable:true});}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
