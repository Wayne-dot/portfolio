'use client';

import ProjectLayout, { Section } from '@/components/ProjectLayout';

export default function LedMatrixProject() {
  return (
    <>
      <ProjectLayout
        title="LED Matrix Display"
        visualContent={
          <div className="grid grid-cols-2 gap-6">
            {/* Left Content - Text Info */}
            <div className="col-span-1 space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Project Overview</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">A custom LED matrix display with high refresh rates and grayscale rendering capabilities, designed from the ground up with a focus on efficiency and performance.</p>
              </div>

              {/* Tech Stack */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Technologies</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">Hardware</p>
                    <div className="flex flex-wrap gap-2">
                      {['LEDs', 'Shift Register', 'Decoder', 'AVR MCU'].map((tech) => (
                        <span key={tech} className="text-xs bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100 px-2 py-1 rounded-full font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">Software</p>
                    <div className="flex flex-wrap gap-2">
                      {['C++', 'SPI', 'I²C'].map((tech) => (
                        <span key={tech} className="text-xs bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100 px-2 py-1 rounded-full font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 rounded-lg p-6 border border-red-200 dark:border-red-800">
                <h3 className="text-sm font-bold text-red-900 dark:text-red-100 mb-4 uppercase tracking-wide">Key Metrics</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-red-800 dark:text-red-200">Resolution</p>
                    <p className="text-lg font-bold text-red-900 dark:text-red-50">32x32 LEDs</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-red-800 dark:text-red-200">Refresh Rate</p>
                    <p className="text-lg font-bold text-red-900 dark:text-red-50">500+ Hz</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-red-800 dark:text-red-200">Development Time</p>
                    <p className="text-lg font-bold text-red-900 dark:text-red-50">3 Months</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - YouTube Video */}
            <div className="col-span-1">
              <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300">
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
          </div>
        }
      >
        <Section title="Objectives" color="gray">
          <ul className="list-disc pl-5 space-y-2">
            <li>Create a high-brightness LED matrix with smooth grayscale rendering</li>
            <li>Implement efficient multiplexing for optimal refresh rates</li>
            <li>Develop a custom PCB for reliable performance</li>
            <li>Create a versatile firmware for various display patterns</li>
          </ul>
        </Section>

        <Section title="Outcomes & Contributions" color="green">
          <ul className="list-disc pl-5 space-y-2">
            <li>Designed and assembled a custom LED matrix using decoder and shift-register multiplexing</li>
            <li>Created SPICE-validated schematics and a hand-built prototype</li>
            <li>Developed AVR firmware in C++ with SPI and I²C communication</li>
            <li>Achieved 500+ Hz refresh rate with smooth grayscale animations</li>
          </ul>
        </Section>

        <Section title="Technical Details & Skills" color="red">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium">Hardware Design</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">LED matrix design, multiplexing circuits, custom PCB layout</p>
            </div>
            <div>
              <h3 className="font-medium">Firmware Development</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">AVR microcontroller programming, timing optimization, grayscale PWM</p>
            </div>
            <div>
              <h3 className="font-medium">Circuit Analysis</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">SPICE simulation, power calculations, signal integrity</p>
            </div>
          </div>
        </Section>
      </ProjectLayout>
    </>
  );
}