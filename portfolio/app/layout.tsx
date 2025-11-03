import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// Viewport configuration
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#111827' },
  ],
};

export const metadata: Metadata = {
  title: 'Your Name | Full Stack Developer',
  description: 'Personal portfolio of Your Name, a Full Stack Developer',
  keywords: ['portfolio', 'web development', 'full stack', 'react', 'next.js'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Name | Full Stack Developer',
    description: 'Personal portfolio of Your Name, a Full Stack Developer',
    url: 'https://yourwebsite.com',
    siteName: 'Your Name',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`} suppressHydrationWarning>
      <body className={`${inter.className} relative min-h-screen bg-white font-sans text-gray-900 antialiased transition-colors duration-200 dark:bg-gray-900 dark:text-gray-100`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
