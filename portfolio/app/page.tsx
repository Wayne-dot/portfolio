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
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="relative flex flex-col justify-start pt-12 pb-20 md:pt-16 md:pb-24">
        <div className={`relative text-center md:text-left transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="block">Hi, I&apos;m</span>
            <span className="block">Wayne Ting</span>
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-stone-700 dark:text-stone-300 md:mx-0 md:text-2xl">
            Electrical Engineer specializing in hardware design, analog circuit design, and embedded systems development.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <div className="flex space-x-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative rounded-md border-2 border-stone-900 bg-white p-3 text-stone-900 transition-colors hover:bg-stone-900 hover:text-white dark:border-stone-50 dark:bg-stone-950 dark:text-stone-50 dark:hover:bg-stone-50 dark:hover:text-stone-900"
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>

            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 rounded-md border-2 border-stone-900 bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-stone-900 dark:border-stone-50 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-stone-950 dark:hover:text-stone-50"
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
          <h2 className="mb-3 text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-5xl">
            Featured Projects
          </h2>
          <p className="text-lg text-stone-700 dark:text-stone-300">
            A showcase of my recent work in hardware, analog circuits, and embedded systems
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* LED Matrix Project */}
          <Link
            href="/projects/led-matrix"
            className="group flex flex-col rounded-md border-2 border-stone-900 bg-white p-8 transition-colors hover:bg-stone-50 dark:border-stone-50 dark:bg-stone-950 dark:hover:bg-stone-900"
          >
            <h3 className="mb-3 text-2xl font-bold text-stone-900 dark:text-stone-50">
              LED Matrix
            </h3>
            <p className="mb-6 flex-1 leading-relaxed text-stone-700 dark:text-stone-300">
              I designed and assembled a custom LED matrix using decoder and shift-register multiplexing,
              supported by SPICE-validated schematics and a hand-built prototype. I developed AVR firmware in C++ with SPI and I²C communication,
              PWM control, and Bit Angle Modulation for grayscale rendering.
            </p>
            <span className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-50">
              View Project
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          {/* Self-balancing Robot Project */}
          <Link
            href="/projects/self-balancing-robot"
            className="group flex flex-col rounded-md border-2 border-stone-900 bg-white p-8 transition-colors hover:bg-stone-50 dark:border-stone-50 dark:bg-stone-950 dark:hover:bg-stone-900"
          >
            <h3 className="mb-3 text-2xl font-bold text-stone-900 dark:text-stone-50">
              Self-balancing Robot
            </h3>
            <p className="mb-6 flex-1 leading-relaxed text-stone-700 dark:text-stone-300">
              I designed schematics, PCB layouts, and 3D models aligned with JLCPCB assembly guidelines, creating a custom board and mechanical integration that supports the robot&apos;s structure and enclosure. I implemented I²C sensor interfaces and a PID controller on an ESP32.
            </p>
            <span className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-50">
              View Project
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          {/* Folded Cascode Op-Amp Project */}
          <Link
            href="/projects/folded-cascode-opamp"
            className="group flex flex-col rounded-md border-2 border-stone-900 bg-white p-8 transition-colors hover:bg-stone-50 dark:border-stone-50 dark:bg-stone-950 dark:hover:bg-stone-900"
          >
            <h3 className="mb-3 text-2xl font-bold text-stone-900 dark:text-stone-50">
              Folded Cascode Op-Amp
            </h3>
            <p className="mb-6 flex-1 leading-relaxed text-stone-700 dark:text-stone-300">
              I designed a unity-gain-stable folded cascode operational amplifier, hand-sizing all 16 MOSFETs using gm/Id methodology.
              Simulated in PSpice, it achieves 76 dB DC gain, 27.9 MHz GBW, and 61° phase margin with no compensation network.
            </p>
            <span className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-50">
              View Project
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          {/* Image Captioning Project */}
          <Link
            href="/projects/image-captioning"
            className="group flex flex-col rounded-md border-2 border-stone-900 bg-white p-8 transition-colors hover:bg-stone-50 dark:border-stone-50 dark:bg-stone-950 dark:hover:bg-stone-900"
          >
            <h3 className="mb-3 text-2xl font-bold text-stone-900 dark:text-stone-50">
              Image Captioning
            </h3>
            <p className="mb-6 flex-1 leading-relaxed text-stone-700 dark:text-stone-300">
              I built a deep learning model that writes natural-language captions for photos, pairing a frozen MobileNetV2 encoder with an LSTM decoder trained on Flickr8k.
              Beam search decoding reached a BLEU-4 of 0.188, and a Flask app lets users upload an image and get a caption back.
            </p>
            <span className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-50">
              View Project
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="mb-12 text-center md:text-left">
          <h2 className="mb-3 text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-5xl">
            Experience
          </h2>
          <p className="text-lg text-stone-700 dark:text-stone-300">
            My professional journey and work experience
          </p>
        </div>

        <div className="rounded-md border-2 border-stone-900 bg-white p-8 dark:border-stone-50 dark:bg-stone-950 md:p-12">
          <div className="space-y-10">
            {/* IT Technician */}
            <div className="border-l-2 border-stone-900 pl-6 dark:border-stone-50">
              <h4 className="mb-1 text-xl font-semibold text-stone-900 dark:text-stone-50">IT Technician</h4>
              <p className="mb-1 text-sm font-medium text-stone-700 dark:text-stone-300">
                Stony Brook University - Division of Information Technology
              </p>
              <p className="mb-4 text-sm text-stone-600 dark:text-stone-400">2025 - Present</p>
              <p className="leading-relaxed text-stone-700 dark:text-stone-300">
                I provided technical support to students and staff by resolving networking issues, maintaining printers, and assisting users at the tech station.
                I handled software troubleshooting, password resets, hardware diagnostics, and secure drive disposal, while also managing the ticketing system, updating cases, reimaging devices,
                and delivering timely remote support.
              </p>
            </div>

            {/* Teaching Assistant */}
            <div className="border-l-2 border-stone-900 pl-6 dark:border-stone-50">
              <h4 className="mb-1 text-xl font-semibold text-stone-900 dark:text-stone-50">Teaching Assistant</h4>
              <p className="mb-1 text-sm font-medium text-stone-700 dark:text-stone-300">
                Stony Brook University
              </p>
              <p className="mb-4 text-sm text-stone-600 dark:text-stone-400">Jan 2024 - May 2024 · 5 mos · On-site</p>
              <p className="leading-relaxed text-stone-700 dark:text-stone-300">
                Offering support during office hours and providing guidance to students in Calculus 3 class.
              </p>
            </div>

            {/* Website Developer */}
            <div className="border-l-2 border-stone-900 pl-6 dark:border-stone-50">
              <h4 className="mb-1 text-xl font-semibold text-stone-900 dark:text-stone-50">Website Developer</h4>
              <p className="mb-1 text-sm font-medium text-stone-700 dark:text-stone-300">
                Deck &amp; French Contracting Inc. • Pelham, NY
              </p>
              <p className="mb-4 text-sm text-stone-600 dark:text-stone-400">August 2023 - Present</p>
              <ul className="space-y-2 leading-relaxed text-stone-700 dark:text-stone-300">
                <li className="flex items-start">
                  <span className="mr-2 mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-stone-900 dark:bg-stone-50" />
                  <span>Developed and maintained a responsive website using JavaScript, HTML, and CSS, increasing user engagement by 30% through an improved user interface and experience</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-stone-900 dark:bg-stone-50" />
                  <span>Boosted client inquiries by 20% through innovative features, maintaining an average of 50 visitors per month</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-stone-900 dark:bg-stone-50" />
                  <span>Leveraged AWS for hosting and domain management, improving loading speed by 25% and achieving 100% cross-platform compatibility across desktop, tablet, and mobile devices</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex justify-center md:justify-start">
            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2 rounded-md border-2 border-stone-900 bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-stone-900 dark:border-stone-50 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-stone-950 dark:hover:text-stone-50"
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
          <h2 className="mb-3 text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-5xl">
            Education
          </h2>
        </div>

        <div className="rounded-md border-2 border-stone-900 bg-white p-8 dark:border-stone-50 dark:bg-stone-950 md:p-12">
          <div className="border-l-2 border-stone-900 pl-6 dark:border-stone-50">
            <h4 className="mb-1 text-xl font-semibold text-stone-900 dark:text-stone-50">Degree in Electrical Engineering</h4>
            <p className="mb-1 text-sm font-medium text-stone-700 dark:text-stone-300">
              Stony Brook University
            </p>
            <p className="text-sm text-stone-600 dark:text-stone-400">2023 - 2027</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-5xl">
            Get In Touch
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-stone-700 dark:text-stone-300">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </div>

        <div className="mx-auto max-w-2xl rounded-md border-2 border-stone-900 bg-white p-8 dark:border-stone-50 dark:bg-stone-950 md:p-12">
          <div className="text-center">
            <p className="mb-8 text-stone-700 dark:text-stone-300">
              Have a project in mind or want to collaborate? Feel free to reach out!
            </p>
            <a
              href="mailto:wayneting.wc@gmail.com"
              className="group inline-flex items-center gap-2 rounded-md border-2 border-stone-900 bg-stone-900 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white hover:text-stone-900 dark:border-stone-50 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-stone-950 dark:hover:text-stone-50"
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
