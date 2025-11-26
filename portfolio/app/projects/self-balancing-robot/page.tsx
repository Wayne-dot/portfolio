import ProjectLayout, { Section } from '@/components/ProjectLayout';
import Image from 'next/image';

export default function SelfBalancingRobotProject() {
  return (
    <ProjectLayout
      title="Self-Balancing Robot"
      visualContent={
        <div className="space-y-6">
          <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800">
            <div className="aspect-video bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <span className="text-gray-400">Robot Image</span>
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
        <p>An autonomous self-balancing robot that maintains its upright position using an IMU sensor and PID control, built with custom PCBs and 3D-printed components.</p>
      </Section>

      <Section title="Objectives" color="gray">
        <ul className="list-disc pl-5 space-y-2">
          <li>Design a stable and responsive self-balancing mechanism</li>
          <li>Create custom PCBs for reliable motor control and sensor integration</li>
          <li>Implement a robust PID control algorithm</li>
          <li>Design an ergonomic and functional 3D-printed chassis</li>
        </ul>
      </Section>

      <Section title="Outcomes & Contributions" color="green">
        <ul className="list-disc pl-5 space-y-2">
          <li>Designed schematics and PCB layouts following JLCPCB assembly guidelines</li>
          <li>Created 3D models for the robot's structure and enclosure</li>
          <li>Developed a custom PCB integrating motor drivers and sensor interfaces</li>
          <li>Implemented I²C sensor interfaces for IMU data acquisition</li>
          <li>Programmed a PID controller on ESP32 for stable balancing</li>
        </ul>
      </Section>

      <Section title="Technical Details & Skills" color="red">
        <div className="space-y-4">
          <div>
            <h3 className="font-medium">Hardware</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">ESP32, IMU Sensors, DC Motors, Custom PCBs</p>
          </div>
          <div>
            <h3 className="font-medium">Software</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">C++, PID Control, I²C Communication, Real-time Systems</p>
          </div>
          <div>
            <h3 className="font-medium">Tools</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Altium Designer, Fusion 360, PlatformIO</p>
          </div>
        </div>
      </Section>
    </ProjectLayout>
  );
}
