import type { Metadata } from 'next';
import { Almarai, Instrument_Serif } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { Nav } from '@/components/nav';
import { DonateModal } from '@/components/ui/donate-modal';
import './globals.css';

const almarai = Almarai({
  subsets: ['latin'],
  variable: '--font-almarai',
  weight: ['300', '400', '700', '800'],
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  style: ['italic'],
  weight: '400',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yemisgana Charity Organization — Building Schools in the Gurage Zone',
  description:
    'Yemisgana Charity Organization builds and renovates schools in the Gurage Zone of Ethiopia, giving 7,000+ children access to safe, modern learning environments.',
  openGraph: {
    title: 'Yemisgana Charity Organization',
    description: 'Building schools and brighter futures for children in the Gurage Zone of Ethiopia.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/images/logo.png', type: 'image/png', sizes: 'any' },
    ],
    apple: '/images/logo.png',
    shortcut: '/images/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${almarai.variable} ${instrumentSerif.variable} bg-[#FAF7F2]`} data-theme="light" suppressHydrationWarning>
      <body className="antialiased bg-[#FAF7F2] text-[#1A1A1A]" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Initialize theme before first paint - default to light
                function initTheme() {
                  const stored = localStorage.getItem('theme');
                  const theme = stored || 'light';
                  document.documentElement.setAttribute('data-theme', theme);
                }
                initTheme();

                // Clean rtrvr attributes
                function clean(el) {
                  if (!el) return;
                  const attrs = el.attributes;
                  if (attrs) {
                    for (let i = attrs.length - 1; i >= 0; i--) {
                      const name = attrs[i].name;
                      if (name.startsWith('rtrvr-')) {
                        el.removeAttribute(name);
                      }
                    }
                  }
                  for (let i = 0; i < el.children.length; i++) {
                    clean(el.children[i]);
                  }
                }
                clean(document.documentElement);
                const observer = new MutationObserver((mutations) => {
                  mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes' && mutation.attributeName && mutation.attributeName.startsWith('rtrvr-')) {
                      observer.disconnect();
                      mutation.target.removeAttribute(mutation.attributeName);
                      observer.observe(document.documentElement, { attributes: true, subtree: true });
                    }
                  });
                });
                observer.observe(document.documentElement, { attributes: true, subtree: true });
              })();
            `
          }}
        />
        <div className="noise-overlay" />
        <Nav />
        <DonateModal />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
