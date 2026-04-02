import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Sidebar } from '@/components/sidebar';
import { MobileNav } from '@/components/mobile-nav';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Pace | Personal Finance for Young Professionals',
  description: 'A simpler, less intimidating way to understand your money habits.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#F9FAFB] text-slate-900 font-sans antialiased selection:bg-teal-100 selection:text-teal-900">
        <div className="flex h-screen overflow-hidden">
          {/* Desktop Sidebar */}
          <aside className="hidden md:flex w-64 flex-col border-r border-slate-200 bg-white">
            <Sidebar />
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
            <div className="mx-auto max-w-5xl p-4 md:p-8 lg:p-12">
              {children}
            </div>
          </main>

          {/* Mobile Navigation */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/80 backdrop-blur-md pb-safe">
            <MobileNav />
          </div>
        </div>
      </body>
    </html>
  );
}
