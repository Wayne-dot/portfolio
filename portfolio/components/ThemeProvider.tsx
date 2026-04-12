'use client';

import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  // Set initial theme after mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      const initialIsDark = savedTheme === 'dark';
      document.documentElement.classList.toggle('dark', initialIsDark);
      setIsDark(initialIsDark);
      setMounted(true);
    }
  }, []);

  // Update the theme and save preference
  const toggleTheme = () => {
    if (typeof window === 'undefined') return;
    
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Don't render the UI until we know the theme to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-white">
        {children}
      </div>
    );
  }

  return (
    <>
      {children}
      <div className="fixed bottom-6 right-6 z-50">
        <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
      </div>
    </>
  );
}
