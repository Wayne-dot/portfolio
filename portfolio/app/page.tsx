'use client';

import Link from 'next/link';
import { FiGithub, FiLinkedin, FiMail, FiTwitter, FiArrowRight, FiDownload } from 'react-icons/fi';
import { useEffect, useState } from 'react';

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
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="relative flex min-h-[85vh] flex-col justify-center">
        <div className={`relative text-center md:text-left transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="block">Hi, I&apos;m</span>
            <span className="block bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 bg-clip-text text-transparent dark:from-amber-400 dark:via-amber-300 dark:to-amber-400">
              Wayne Ting
            </span>
          </h1>
          
          <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-slate-600 dark:text-slate-400 md:mx-0 md:text-2xl">
            Electrical Engineer specializing in hardware design and embedded systems development.
          </p>
          
          <div className="flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative rounded-xl bg-white p-3 text-gray-700 shadow-sm transition-all duration-300 hover:scale-110 hover:bg-amber-50 hover:text-amber-600 hover:shadow-md dark:bg-slate-800 dark:text-gray-300 dark:hover:bg-slate-700 dark:hover:text-amber-400"
                  aria-label={link.name}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {link.icon}
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-900 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 dark:bg-slate-100 dark:text-slate-900">
                    {link.name}
                  </span>
                </a>
              ))}
            </div>
            
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 rounded-xl bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-amber-700 hover:shadow-lg dark:bg-amber-500 dark:hover:bg-amber-400"
            >
              View My Work
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20">
        <div className="mb-12 text-center md:text-left">
          <h2 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Featured <span className="text-amber-600 dark:text-amber-400">Projects</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            A showcase of my recent work in hardware and embedded systems
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2">
          {/* LED Matrix Project */}
          <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-800/50">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50/0 to-amber-50/0 transition-all duration-300 group-hover:from-amber-50/50 group-hover:to-transparent dark:group-hover:from-amber-900/10" />
            
            <div className="relative flex h-full flex-col">
              <div className="mb-4 flex items-start justify-between">
                <div className="rounded-lg bg-amber-100 p-2 dark:bg-amber-900/30">
                  <svg className="h-6 w-6 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <Link 
                  href="/projects/led-matrix" 
                  className="opacity-0 transition-all group-hover:opacity-100"
                >
                  <div className="rounded-full bg-slate-100 p-2 transition-colors hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600">
                    <FiArrowRight className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                  </div>
                </Link>
              </div>
              
              <div className="flex-1">
                <Link href="/projects/led-matrix" className="block">
                  <h3 className="mb-3 text-2xl font-bold transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                    LED Matrix
                  </h3>
                </Link>
                <p className="mb-6 leading-relaxed text-slate-600 dark:text-slate-400">
                  I designed and assembled a custom LED matrix using decoder and shift-register multiplexing, 
                  supported by SPICE-validated schematics and a hand-built prototype. I developed AVR firmware in C++ with SPI and I²C communication, 
                  PWM control, and Bit Angle Modulation for grayscale rendering.
                </p>
              </div>
              
              <div className="flex items-center gap-2 text-sm font-medium text-amber-600 dark:text-amber-400">
                <Link href="/projects/led-matrix" className="flex items-center gap-2 transition-transform hover:gap-3">
                  View Project
                  <FiArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Self-balancing Robot Project */}
          <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-800/50">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 transition-all duration-300 group-hover:from-blue-50/50 group-hover:to-transparent dark:group-hover:from-blue-900/10" />
            
            <div className="relative flex h-full flex-col">
              <div className="mb-4 flex items-start justify-between">
                <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30">
                  <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <Link 
                  href="/projects/self-balancing-robot" 
                  className="opacity-0 transition-all group-hover:opacity-100"
                >
                  <div className="rounded-full bg-slate-100 p-2 transition-colors hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600">
                    <FiArrowRight className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                  </div>
                </Link>
              </div>
              
              <div className="flex-1">
                <Link href="/projects/self-balancing-robot" className="block">
                  <h3 className="mb-3 text-2xl font-bold transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    Self-balancing Robot
                  </h3>
                </Link>
                <p className="mb-6 leading-relaxed text-slate-600 dark:text-slate-400">
                  I designed schematics, PCB layouts, and 3D models aligned with JLCPCB assembly guidelines, creating a custom board and mechanical integration that supports the robot&apos;s structure and enclosure. I implemented I²C sensor interfaces and a PID controller on an ESP32.
                </p>
              </div>
              
              <div className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                <Link href="/projects/self-balancing-robot" className="flex items-center gap-2 transition-transform hover:gap-3">
                  View Project
                  <FiArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="mb-12 text-center md:text-left">
          <h2 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="text-amber-600 dark:text-amber-400">Experience</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            My professional journey and work experience
          </p>
        </div>
        
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-800/50 md:p-12">
          <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-amber-500 before:to-blue-500">
            {/* IT Technician */}
            <div className="relative mb-12">
              <div className="absolute -left-12 top-1 h-3 w-3 rounded-full bg-amber-500 ring-4 ring-white dark:ring-slate-800" />
              <h4 className="mb-1 text-xl font-semibold">IT Technician</h4>
              <p className="mb-3 text-sm font-medium text-amber-600 dark:text-amber-400">
                Stony Brook University - Division of Information Technology
              </p>
              <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">2025 - Present</p>
              <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                I provided technical support to students and staff by resolving networking issues, maintaining printers, and assisting users at the tech station. 
                I handled software troubleshooting, password resets, hardware diagnostics, and secure drive disposal, while also managing the ticketing system, updating cases, reimaging devices, 
                and delivering timely remote support.
              </p>
            </div>
            
            {/* Website Developer */}
            <div className="relative">
              <div className="absolute -left-12 top-1 h-3 w-3 rounded-full bg-amber-500 ring-4 ring-white dark:ring-slate-800" />
              <h4 className="mb-1 text-xl font-semibold">Website Developer</h4>
              <p className="mb-3 text-sm font-medium text-amber-600 dark:text-amber-400">
                Deck & French Contracting Inc. • Pelham, NY
              </p>
              <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">August 2023 - Present</p>
              <ul className="space-y-2 leading-relaxed text-slate-600 dark:text-slate-400">
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" />
                  <span>Developed and maintained a responsive website using JavaScript, HTML, and CSS, increasing user engagement by 30% through an improved user interface and experience</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" />
                  <span>Boosted client inquiries by 20% through innovative features, maintaining an average of 50 visitors per month</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" />
                  <span>Leveraged AWS for hosting and domain management, improving loading speed by 25% and achieving 100% cross-platform compatibility across desktop, tablet, and mobile devices</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-10 flex justify-center md:justify-start">
            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2 rounded-xl bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-amber-700 hover:shadow-lg dark:bg-amber-500 dark:hover:bg-amber-400"
            >
              <FiDownload className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20">
        <div className="mb-12 text-center md:text-left">
          <h2 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="text-amber-600 dark:text-amber-400">Education</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            My academic background and qualifications
          </p>
        </div>
        
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-800/50 md:p-12">
          <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:to-transparent">
            <div className="relative">
              <div className="absolute -left-12 top-1 h-3 w-3 rounded-full bg-blue-500 ring-4 ring-white dark:ring-slate-800" />
              <h4 className="mb-1 text-xl font-semibold">Degree in Electrical Engineering</h4>
              <p className="mb-3 text-sm font-medium text-blue-600 dark:text-blue-400">
                Stony Brook University
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">2023 - 2027</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Get In <span className="text-amber-600 dark:text-amber-400">Touch</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </div>
        
        <div className="mx-auto max-w-2xl rounded-2xl border border-gray-200 bg-gradient-to-br from-amber-50/50 to-blue-50/50 p-8 shadow-sm dark:border-slate-800 dark:from-slate-800/50 dark:to-slate-800/50 md:p-12">
          <div className="text-center">
            <div className="mb-6 inline-flex rounded-full bg-amber-100 p-4 dark:bg-amber-900/30">
              <FiMail className="h-8 w-8 text-amber-600 dark:text-amber-400" />
            </div>
            <p className="mb-8 text-slate-600 dark:text-slate-400">
              Have a project in mind or want to collaborate? Feel free to reach out!
            </p>
            <a
              href="mailto:wayneting.wc@gmail.com"
              className="group inline-flex items-center gap-2 rounded-xl bg-amber-600 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-amber-700 hover:shadow-lg dark:bg-amber-500 dark:hover:bg-amber-400"
            >
              <FiMail className="h-5 w-5" />
              Send me an email
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
