import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';
import Link from 'next/link';
import { FiGithub, FiLinkedin, FiMail, FiBriefcase, FiUser, FiBookOpen } from 'react-icons/fi';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// Viewport configuration
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fffff0' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

export const metadata: Metadata = {
  title: 'Your Name | Portfolio',
  description: 'Professional portfolio of Your Name',
  keywords: ['portfolio', 'web development', 'full stack', 'react', 'next.js'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Name | Portfolio',
    description: 'Professional portfolio of Your Name',
    url: 'https://yourwebsite.com',
    siteName: 'Your Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Name | Full Stack Developer',
    description: 'Personal portfolio of Your Name, a Full Stack Developer',
    creator: '@yourusername',
  },
};

const navigation = [
  { name: 'Home', href: '#', icon: <FiUser className="h-5 w-5" /> },
  { name: 'Portfolio', href: '#portfolio', icon: <FiBriefcase className="h-5 w-5" /> },
  { name: 'Experience', href: '#experience', icon: <FiBriefcase className="h-5 w-5" /> },
  { name: 'Education', href: '#education', icon: <FiBookOpen className="h-5 w-5" /> },
  { name: 'Contact', href: '#contact', icon: <FiMail className="h-5 w-5" /> },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-white dark:bg-black text-black dark:text-white`}>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <header className="sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
              <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                  <div className="flex items-center">
                    <Link href="/" className="text-xl font-bold">
                      Wayne Ting
                    </Link>
                  </div>
                  <div className="hidden md:block">
                    <div className="ml-10 flex items-center space-x-4">
                      {navigation.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white transition-colors"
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
