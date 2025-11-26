'use client';

import Link from 'next/link';
import { FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/Wayne-dot',
    icon: <FiGithub className="h-5 w-5" />,
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/wayne-ting-4b638a203',
    icon: <FiLinkedin className="h-5 w-5" />,
  },
  {
    name: 'Email',
    url: 'mailto:wayneting.wc@gmail.com',
    icon: <FiMail className="h-5 w-5" />,
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/Wayne76042270',
    icon: <FiTwitter className="h-5 w-5" />,
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="flex min-h-[70vh] flex-col justify-center">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Hi, I'm <span className="font-bold">Wayne Ting</span>
          </h1>
          <h2 className="mt-3 text-2xl font-medium text-slate-600 dark:text-slate-300 sm:text-3xl">
            Aspiring Electrical Engineer
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300 md:mx-0">
            I build hardware and software to solve problems.
          </p>
          
          <div className="mt-8 flex justify-center space-x-4 md:justify-start">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-gray-700 hover:bg-gray-100 hover:text-black dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
                aria-label={link.name}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold">Portfolio</h2>
          {/* <Link 
            href="/projects" 
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
          >
            View All Projects
          </Link> */}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {/* LED Matrix Project */}
          <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-800">
            <div className="flex h-full flex-col">
              <div className="flex-1">
                <Link href="/projects/led-matrix" className="group-hover:text-black dark:group-hover:text-white transition-colors">
                  <h3 className="text-xl font-semibold inline-flex items-center">
                    LED Matrix
                    <svg className="ml-1 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </h3>
                </Link>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  I designed and assembled a custom LED matrix using decoder and shift-register multiplexing, 
                  supported by SPICE-validated schematics and a hand-built prototype. I developed AVR firmware in C++ with SPI and I²C communication, 
                  PWM control, and Bit Angle Modulation for grayscale rendering.
                </p>
              </div>
              <div className="mt-6">
                <Link 
                  href="/projects/led-matrix" 
                  className="inline-flex items-center text-sm font-medium text-black hover:text-gray-800 dark:text-white dark:hover:text-gray-300"
                >
                  View Project
                  <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Self-balancing Robot Project */}
          <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-800">
            <div className="flex h-full flex-col">
              <div className="flex-1">
                <Link href="/projects/self-balancing-robot" className="group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  <h3 className="text-xl font-semibold inline-flex items-center">
                    Self-balancing Robot
                    <svg className="ml-1 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </h3>
                </Link>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  I designed schematics, PCB layouts, and 3D models aligned with JLCPCB assembly guidelines, creating a custom board and mechanical integration that supports the robot's structure and enclosure. I implemented I²C sensor interfaces and a PID controller on an ESP32.
                </p>
              </div>
              <div className="mt-6">
                <Link 
                  href="/projects/self-balancing-robot" 
                  className="inline-flex items-center text-sm font-medium text-black hover:text-gray-800 dark:text-white dark:hover:text-gray-300"
                >
                  View Project
                  <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-16">
        <h2 className="mb-8 text-3xl font-bold">Resume</h2>
        <div className="rounded-lg border border-amber-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-800">
          <h3 className="text-xl font-semibold">Experience</h3>
          <div className="mt-4 space-y-6">
            <div>
              <h4 className="font-medium">IT technician</h4>
              <p className="text-slate-600 dark:text-slate-300">Stony Brook University - Division of Information Technology • 2025 - Present</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300">I provided technical support to students and staff by resolving networking issues, maintaining printers, and assisting users at the tech station. 
                I handled software troubleshooting, password resets, hardware diagnostics, and secure drive disposal, while also managing the ticketing system, updating cases, reimaging devices, 
                and delivering timely remote support.</p>
            </div>
          </div>
          
          <h3 className="mt-8 text-xl font-semibold">Education</h3>
          <div className="mt-4">
            <h4 className="font-medium">Degree in Electrical Engineering</h4>
            <p className="text-slate-600 dark:text-slate-300">Stony Brook University • 2023 - 2027</p>
          </div>
          
          <a
            href="/resume.pdf"
            download
            className="mt-6 inline-flex items-center rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:bg-amber-700 dark:hover:bg-amber-600"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16">
        <h2 className="mb-8 text-3xl font-bold">Get In Touch</h2>
        <div className="rounded-lg border border-amber-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-800">
          <p className="mb-6 text-slate-600 dark:text-slate-300">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <a
            href="mailto:wayneting.wc@gmail.com"
            className="inline-flex items-center rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:bg-amber-700 dark:hover:bg-amber-600"
          >
            <FiMail className="mr-2 h-4 w-4" />
            Send me an email
          </a>
        </div>
      </section>
    </div>
  );
}
