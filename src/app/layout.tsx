import type { Metadata, Viewport } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0A0A0C',
};

export const metadata: Metadata = {
  title: {
    default: 'Nebula — Offline Ambient Soundscape Studio & OLED Bedside Clock',
    template: '%s · Nebula',
  },
  description:
    'Blend 64 gapless ambient and ASMR audio layers, run Pomodoro and sleep fade-out timers, and dock into 30 OLED Always-On clock faces. 100% offline on Android with zero ads or tracking.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} dark`}>
      <body className="min-h-screen bg-[#0A0A0C] text-zinc-100 antialiased">
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}