'use client';

import ProjectLayout, { Section } from '@/components/ProjectLayout';

export default function LedMatrixProject() {
  return (
    <>
      <ProjectLayout
        title="LED Matrix Display"
        visualContent={
          <div className="space-y-6">
            <div className="rounded-md border-2 border-stone-900 bg-white p-6 dark:border-stone-50 dark:bg-stone-950">
              <h3 className="mb-3 text-lg font-bold text-stone-900 dark:text-stone-50">Project Overview</h3>
              <p className="leading-relaxed text-stone-700 dark:text-stone-300">A custom LED matrix display with high refresh rates and grayscale rendering capabilities, designed from the ground up with a focus on efficiency and performance.</p>
            </div>

            {/* Tech Stack */}
            <div className="rounded-md border-2 border-stone-900 bg-white p-6 dark:border-stone-50 dark:bg-stone-950">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-stone-900 dark:text-stone-50">Technologies</h3>
              <div className="space-y-3">
                <div>
                  <p className="mb-2 text-xs font-semibold text-stone-700 dark:text-stone-300">Hardware</p>
                  <div className="flex flex-wrap gap-2">
                    {['LEDs', 'Shift Register', 'Decoder', 'AVR MCU'].map((tech) => (
                      <span key={tech} className="rounded-md border-2 border-stone-900 bg-white px-2.5 py-1 text-xs font-medium text-stone-900 dark:border-stone-50 dark:bg-stone-950 dark:text-stone-50">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold text-stone-700 dark:text-stone-300">Software</p>
                  <div className="flex flex-wrap gap-2">
                    {['C++', 'SPI', 'I²C'].map((tech) => (
                      <span key={tech} className="rounded-md border-2 border-stone-900 bg-white px-2.5 py-1 text-xs font-medium text-stone-900 dark:border-stone-50 dark:bg-stone-950 dark:text-stone-50">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="rounded-md border-2 border-stone-900 bg-white p-6 dark:border-stone-50 dark:bg-stone-950">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-stone-900 dark:text-stone-50">Key Metrics</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">Resolution</p>
                  <p className="text-lg font-bold text-stone-900 dark:text-stone-50">32x32 LEDs</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">Refresh Rate</p>
                  <p className="text-lg font-bold text-stone-900 dark:text-stone-50">500+ Hz</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">Development Time</p>
                  <p className="text-lg font-bold text-stone-900 dark:text-stone-50">3 Months</p>
                </div>
              </div>
            </div>

            {/* YouTube Video */}
            <div className="overflow-hidden rounded-md border-2 border-stone-900 dark:border-stone-50">
              <div className="relative aspect-video bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/DZTN1y-VB4I"
                  title="LED Matrix Display Demo"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        }
      >
        <Section title="Objectives">
          <ul className="list-disc pl-5 space-y-2">
            <li>Create a high-brightness LED matrix with smooth grayscale rendering</li>
            <li>Implement efficient multiplexing for optimal refresh rates</li>
            <li>Develop a custom PCB for reliable performance</li>
            <li>Create a versatile firmware for various display patterns</li>
          </ul>
        </Section>

        <Section title="Outcomes & Contributions">
          <ul className="list-disc pl-5 space-y-2">
            <li>Designed and assembled a custom LED matrix using decoder and shift-register multiplexing</li>
            <li>Created SPICE-validated schematics and a hand-built prototype</li>
            <li>Developed AVR firmware in C++ with SPI and I²C communication</li>
            <li>Achieved 500+ Hz refresh rate with smooth grayscale animations</li>
          </ul>
        </Section>

        <Section title="Technical Details & Skills">
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Hardware Design</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">LED matrix design, multiplexing circuits, custom PCB layout</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Firmware Development</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">AVR microcontroller programming, timing optimization, grayscale PWM</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Circuit Analysis</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">SPICE simulation, power calculations, signal integrity</p>
            </div>
          </div>
        </Section>
      </ProjectLayout>
    </>
  );
}