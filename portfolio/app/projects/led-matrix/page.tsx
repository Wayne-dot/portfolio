import ProjectLayout, { Section } from '@/components/ProjectLayout';
import Image from 'next/image';

export default function LedMatrixProject() {
  return (
    <ProjectLayout
      title="LED Matrix Display"
      visualContent={
        <div className="space-y-6">
          <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800">
            <div className="aspect-video bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <span className="text-gray-400">LED Matrix Image</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-gray-100 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-800 flex items-center justify-center">
                <span className="text-sm text-gray-400">Image {i}</span>
              </div>
            ))}
          </div>
        </div>
      }
    >
      <Section title="What is it?" color="gray">
        <p>A custom LED matrix display with high refresh rates and grayscale rendering capabilities, designed from the ground up with a focus on efficiency and performance.</p>
      </Section>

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
          <li>Implemented PWM control and Bit Angle Modulation for grayscale rendering</li>
          <li>Currently developing the custom PCB in Altium Designer</li>
        </ul>
      </Section>

      <Section title="Technical Details & Skills" color="red">
        <div className="space-y-4">
          <div>
            <h3 className="font-medium">Hardware</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">AVR microcontrollers, Shift Registers, Decoders, Custom PCB Design</p>
          </div>
          <div>
            <h3 className="font-medium">Software</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">C++, Embedded Systems, SPI, I²C, Bit Angle Modulation</p>
          </div>
          <div>
            <h3 className="font-medium">Tools</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Altium Designer, SPICE, AVR Toolchain</p>
          </div>
        </div>
      </Section>
    </ProjectLayout>
  );
}
