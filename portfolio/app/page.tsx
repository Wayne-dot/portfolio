'use client';

import Link from 'next/link';
import { FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/yourusername',
    icon: <FiGithub className="h-5 w-5" />,
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/yourusername',
    icon: <FiLinkedin className="h-5 w-5" />,
  },
  {
    name: 'Email',
    url: 'mailto:your.email@example.com',
    icon: <FiMail className="h-5 w-5" />,
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/yourusername',
    icon: <FiTwitter className="h-5 w-5" />,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <main className="mx-auto max-w-6xl px-6 py-16 sm:px-12 md:px-16 lg:px-20">
        {/* Hero Section */}
        <section className="flex min-h-[80vh] flex-col justify-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Hi, I&apos;m <span className="text-blue-600 dark:text-blue-400">Your Name</span>
          </h1>
          <h2 className="mb-8 text-2xl font-medium text-gray-600 dark:text-gray-400 sm:text-3xl">
            Full Stack Developer
          </h2>
          <p className="mb-12 max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            I build exceptional digital experiences with modern web technologies.
            Currently focused on building accessible, human-centered products at{' '}
            <a
              href="#"
              className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              target="_blank"
              rel="noopener noreferrer"
            >
              Company Name
            </a>
            .
          </p>

          <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Link
              href="/projects"
              className="rounded-lg bg-blue-600 px-6 py-3 text-center font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
            >
              View My Work
            </Link>
            <Link
              href="/#contact"
              className="rounded-lg border-2 border-gray-200 bg-transparent px-6 py-3 text-center font-medium text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              Get In Touch
            </Link>
          </div>

          <div className="mt-16">
            <div className="mb-4 text-sm font-medium text-gray-500 dark:text-gray-400">
              CONNECT WITH ME
            </div>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20">
          <h2 className="mb-12 text-3xl font-bold">Experience</h2>
          <div className="relative pl-12">
            {/* Enhanced Timeline line with gradient */}
            <div className="absolute left-6 top-0 h-full w-0.5 bg-gradient-to-b from-blue-300 via-blue-500 to-blue-300 dark:from-blue-900 dark:via-blue-600 dark:to-blue-900 opacity-70"></div>
            
            {/* Experience Items */}
            <div className="space-y-12">
              {/* Experience Item 1 */}
              <div className="relative">
                {/* Enhanced Timeline dot with pulse animation */}
                <div className="absolute -left-6 top-1 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center group">
                  <div className="absolute h-6 w-6 rounded-full bg-blue-400/20 dark:bg-blue-900/30 group-hover:animate-ping"></div>
                  <div className="h-3 w-3 rounded-full border-2 border-white bg-blue-500 shadow-lg ring-2 ring-blue-400/50 dark:border-gray-900 dark:ring-blue-500/50"></div>
                </div>
                
                <div className="w-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-xl font-semibold">Senior Software Engineer</h3>
                    <span className="mt-1 text-sm text-gray-600 dark:text-gray-400 sm:mt-0">2021 - Present</span>
                  </div>
                  <p className="mt-1 text-blue-600 dark:text-blue-400">Tech Company Inc.</p>
                  <p className="mt-4 text-gray-700 dark:text-gray-300">
                    Leading a team of developers to build scalable web applications using modern technologies.
                    Spearheaded the migration to microservices architecture, improving system reliability by 40%.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">React</span>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">Node.js</span>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">TypeScript</span>
                  </div>
                </div>
              </div>

              {/* Experience Item 2 */}
              <div className="relative">
                {/* Enhanced Timeline dot with pulse animation */}
                <div className="absolute -left-6 top-1 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center group">
                  <div className="absolute h-6 w-6 rounded-full bg-blue-400/20 dark:bg-blue-900/30 group-hover:animate-ping"></div>
                  <div className="h-3 w-3 rounded-full border-2 border-white bg-blue-500 shadow-lg ring-2 ring-blue-400/50 dark:border-gray-900 dark:ring-blue-500/50"></div>
                </div>
                
                <div className="w-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-xl font-semibold">Full Stack Developer</h3>
                    <span className="mt-1 text-sm text-gray-600 dark:text-gray-400 sm:mt-0">2019 - 2021</span>
                  </div>
                  <p className="mt-1 text-blue-600 dark:text-blue-400">Web Solutions Ltd.</p>
                  <p className="mt-4 text-gray-700 dark:text-gray-300">
                    Developed and maintained multiple client websites and web applications.
                    Implemented responsive designs and optimized frontend performance.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">JavaScript</span>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">Vue.js</span>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">MongoDB</span>
                  </div>
                </div>
              </div>

              {/* Experience Item 3 */}
              <div className="relative">
                {/* Enhanced Timeline dot with pulse animation */}
                <div className="absolute -left-6 top-1 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center group">
                  <div className="absolute h-6 w-6 rounded-full bg-blue-400/20 dark:bg-blue-900/30 group-hover:animate-ping"></div>
                  <div className="h-3 w-3 rounded-full border-2 border-white bg-blue-500 shadow-lg ring-2 ring-blue-400/50 dark:border-gray-900 dark:ring-blue-500/50"></div>
                </div>
                
                <div className="w-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-xl font-semibold">Frontend Developer</h3>
                    <span className="mt-1 text-sm text-gray-600 dark:text-gray-400 sm:mt-0">2017 - 2019</span>
                  </div>
                  <p className="mt-1 text-blue-600 dark:text-blue-400">Digital Creations</p>
                  <p className="mt-4 text-gray-700 dark:text-gray-300">
                    Built responsive user interfaces and implemented interactive features.
                    Collaborated with designers to create pixel-perfect implementations.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">HTML/CSS</span>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">JavaScript</span>
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">jQuery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
