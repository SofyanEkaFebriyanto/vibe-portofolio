import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, IBM_Plex_Mono, Spectral } from 'next/font/google';
import { MotionProvider } from '@/components/MotionProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import '@/styles/globals.css';

const headingFont = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-heading'
});

const bodyFont = Spectral({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-body'
});

const monoFont = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sefy.my.id'),
  title: {
    default: 'Sofyan Eka Febriyanto, Software Developer',
    template: '%s | Sofyan Eka Febriyanto'
  },
  description:
    'Sofyan Eka Febriyanto is a software developer (Laravel, Flutter, Go) building backend APIs, mobile apps, and self-hosted systems. Notes, projects, and services.',
  keywords: ['Sofyan Eka Febriyanto', 'software developer Indonesia', 'backend developer', 'Go developer', 'Laravel', 'Flutter', 'API development', 'self-hosting'],
  authors: [{ name: 'Sofyan Eka Febriyanto', url: 'https://sefy.my.id' }],
  creator: 'Sofyan Eka Febriyanto',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large'
    }
  },
  openGraph: {
    title: 'Sofyan Eka Febriyanto, Software Developer',
    description:
      'Building with code. Thinking with data. Backend APIs, mobile apps, and self-hosted systems.',
    url: 'https://sefy.my.id',
    siteName: 'Sofyan Eka Febriyanto',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Sofyan Eka Febriyanto, building with code. Thinking with data.' }],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sofyan Eka Febriyanto, Software Developer',
    description: 'Building with code. Thinking with data.',
    images: ['/opengraph-image']
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F9F8F6' },
    { media: '(prefers-color-scheme: dark)', color: '#0E121B' }
  ]
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sofyan Eka Febriyanto',
  url: 'https://sefy.my.id',
  jobTitle: 'Software Developer',
  description: 'Software developer focused on backend APIs, mobile apps, and self-hosted infrastructure.',
  knowsAbout: ['Go', 'Laravel', 'Flutter', 'REST APIs', 'Self-hosting', 'Linux'],
  sameAs: [
    'https://github.com/SofyanEkaFebriyanto',
    'https://www.instagram.com/fya.n9',
    'https://www.linkedin.com/in/sofyan-eka-febriyanto',
    'https://x.com/SofyanEkaFebriyanto',
    'https://www.sofyan.bond/'
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`
          }}
        />
      </head>
      <body className="min-h-screen bg-bg text-text">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-accent focus:px-5 focus:text-sm focus:font-semibold focus:text-accentText"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="min-h-[70vh] outline-none">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
