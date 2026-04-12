'use client';

import { useState } from 'react';
import ProjectLayout, { Section } from '@/components/ProjectLayout';
import Image from 'next/image';

export default function SelfBalancingRobotProject() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: '/robot-main.png', alt: 'Self-Balancing Robot', label: 'Robot Assembly' },
    { src: '/Schematic.png', alt: 'Circuit Schematic', label: 'Schematic' },
    { src: '/PCB.png', alt: 'PCB Layout', label: 'PCB Design' },
  ];

  return (
    <>
      <ProjectLayout
        title="Self-Balancing Robot"
        visualContent={
          <div className="space-y-6">
            {/* Gallery */}
            <div className="grid grid-cols-1 gap-4">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="group cursor-pointer overflow-hidden rounded-md border-2 border-stone-900 dark:border-stone-50"
                  onClick={() => setSelectedImage(img.src)}
                >
                  <div className="relative flex aspect-video items-center justify-center bg-white dark:bg-stone-950">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={800}
                      height={600}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      priority={i === 0}
                    />
                    {/* Label Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end justify-start p-4">
                      <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {img.label}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        }
      >
        <Section title="What is it?">
          <p>An autonomous self-balancing robot that maintains its upright position using an IMU sensor and PID control, built with custom PCBs and 3D-printed components.</p>
        </Section>

        <Section title="Objectives">
          <ul className="list-disc pl-5 space-y-2">
            <li>Design a stable and responsive self-balancing mechanism</li>
            <li>Create custom PCBs for reliable motor control and sensor integration</li>
            <li>Implement a robust PID control algorithm</li>
            <li>Design an ergonomic and functional 3D-printed chassis</li>
          </ul>
        </Section>

        <Section title="Outcomes & Contributions">
          <ul className="list-disc pl-5 space-y-2">
            <li>Designed schematics and PCB layouts following JLCPCB assembly guidelines</li>
            <li>Created 3D models for the robot&apos;s structure and enclosure</li>
            <li>Developed a custom PCB integrating motor drivers and sensor interfaces</li>
            <li>Implemented I²C sensor interfaces for IMU data acquisition</li>
            <li>Programmed a PID controller on ESP32 for stable balancing</li>
          </ul>
        </Section>

        <Section title="Technical Details & Skills">
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Hardware</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">ESP32, IMU Sensors, DC Motors, Custom PCBs</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Software</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">C++, PID Control, I²C Communication, Real-time Systems</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Tools</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">Altium Designer, Fusion 360, PlatformIO</p>
            </div>
          </div>
        </Section>
      </ProjectLayout>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] w-full h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Enlarged view"
              width={1200}
              height={800}
              className="w-full h-full object-contain"
            />
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-black text-white transition-colors hover:bg-white hover:text-black"
              onClick={() => setSelectedImage(null)}
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}