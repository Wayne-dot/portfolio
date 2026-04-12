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
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <Link
          href="/"
          className="mb-8 inline-flex items-center rounded-md border-2 border-stone-900 bg-white px-4 py-2 text-sm font-medium text-stone-900 transition-colors hover:bg-stone-900 hover:text-white dark:border-stone-50 dark:bg-stone-950 dark:text-stone-50 dark:hover:bg-stone-50 dark:hover:text-stone-900"
        >
          <FiArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>

        <h1 className="mb-12 text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 md:text-5xl">
          {title}
        </h1>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {children}
          </div>

          {/* Right Column - Visual Content */}
          <div className="sticky top-24 h-fit">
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
};

export function Section({ title, children }: SectionProps) {
  return (
    <div className="rounded-md border-2 border-stone-900 bg-white p-6 dark:border-stone-50 dark:bg-stone-950">
      <h2 className="mb-4 text-xl font-semibold text-stone-900 dark:text-stone-50">{title}</h2>
      <div className="space-y-4 text-stone-700 dark:text-stone-300">
        {children}
      </div>
    </div>
  );
}
