import { ReactNode } from 'react';
import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';

type ProjectLayoutProps = {
  title: string;
  children: ReactNode;
  visualContent: ReactNode;
};

export default function ProjectLayout({ title, children, visualContent }: ProjectLayoutProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 py-12">
        <Link 
          href="/" 
          className="mb-8 inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
        >
          <FiArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
        
        <h1 className="mb-12 text-4xl font-bold tracking-tight">{title}</h1>
        
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {children}
          </div>
          
          {/* Right Column - Visual Content */}
          <div className="sticky top-8 h-fit">
            {visualContent}
          </div>
        </div>
      </div>
    </div>
  );
}

type SectionProps = {
  title: string;
  children: ReactNode;
  color?: 'green' | 'red' | 'blue' | 'gray';
};

export function Section({ title, children, color = 'blue' }: SectionProps) {
  const colorMap = {
    green: 'bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800',
    red: 'bg-red-100 dark:bg-red-900/30 border-red-200 dark:border-red-800',
    blue: 'bg-blue-100 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800',
    gray: 'bg-gray-100 dark:bg-gray-900/30 border-gray-200 dark:border-gray-800',
  };

  return (
    <div className={`rounded-lg border p-6 ${colorMap[color]}`}>
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
}
