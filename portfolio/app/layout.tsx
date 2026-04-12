import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';
import Link from 'next/link';
import { FiGithub, FiLinkedin, FiMail, FiBriefcase, FiUser, FiBookOpen } from 'react-icons/fi';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

// Viewport configuration
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

export const metadata: Metadata = {
  title: 'Wayne Ting | Portfolio',
  description: 'Electrical Engineer specializing in hardware design and embedded systems.',
  keywords: ['portfolio', 'electrical engineering', 'hardware', 'embedded systems', 'pcb'],
  authors: [{ name: 'Wayne Ting' }],
  openGraph: {
    title: 'Wayne Ting | Portfolio',
    description: 'Electrical Engineer specializing in hardware design and embedded systems.',
    siteName: 'Wayne Ting',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wayne Ting | Electrical Engineer',
    description: 'Electrical Engineer specializing in hardware design and embedded systems.',
  },
};

const navigation = [
  { name: 'Home', href: '/', icon: <FiUser className="h-5 w-5" /> },
  { name: 'Portfolio', href: '/#portfolio', icon: <FiBriefcase className="h-5 w-5" /> },
  { name: 'Experience', href: '/#experience', icon: <FiBriefcase className="h-5 w-5" /> },
  { name: 'Education', href: '/#education', icon: <FiBookOpen className="h-5 w-5" /> },
  { name: 'Contact', href: '/#contact', icon: <FiMail className="h-5 w-5" /> },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.variable} bg-white font-sans text-stone-900 dark:bg-stone-950 dark:text-stone-50`}>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <header className="sticky top-0 z-30 border-b-2 border-stone-900 bg-white dark:border-stone-50 dark:bg-stone-950">
              <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                  <div className="flex items-center">
                    <Link href="/" className="group flex items-center gap-2 text-xl font-bold">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-stone-900 bg-stone-900 text-sm font-black text-white transition-transform group-hover:scale-105 dark:border-stone-50 dark:bg-stone-50 dark:text-stone-900">
                        W
                      </span>
                      <span className="text-stone-900 dark:text-stone-50">
                        Wayne Ting
                      </span>
                    </Link>
                  </div>
                  <div className="hidden md:block">
                    <div className="ml-10 flex items-center space-x-1">
                      {navigation.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-center rounded-md px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-900 hover:text-white dark:text-stone-300 dark:hover:bg-stone-50 dark:hover:text-stone-900"
                        >
                          <span className="mr-2">{item.icon}</span>
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </nav>
            </header>
            <main className="flex-1">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
