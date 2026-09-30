'use client';

import { useState } from 'react';
import ProjectLayout, { Section } from '@/components/ProjectLayout';
import Image from 'next/image';

export default function FoldedCascodeOpAmpProject() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: '/opamp-schematic.png', alt: 'Folded cascode op-amp schematic with bias points', label: 'Open-Loop Schematic' },
    { src: '/opamp-bode.png', alt: 'Bode plot of differential gain and phase', label: 'Gain & Phase' },
    { src: '/opamp-cmrr.png', alt: 'CMRR frequency response', label: 'CMRR' },
    { src: '/opamp-buffer.png', alt: 'Unity-gain buffer schematic', label: 'Unity-Gain Buffer' },
    { src: '/opamp-transient.png', alt: 'Unity-gain buffer transient response', label: 'Transient Response' },
    { src: '/opamp-transient-zoom.png', alt: 'Slew rate measurement on rising edge', label: 'Slew Rate Measurement' },
  ];

  const results = [
    { param: 'DC Gain', spec: '> 70 dB', measured: '76.21 dB' },
    { param: 'Unity-Gain Freq (GBW)', spec: '—', measured: '27.9 MHz' },
    { param: 'Phase Margin', spec: '> 60°', measured: '61.04°' },
    { param: 'Slew Rate', spec: '25.2 V/µs', measured: '23.48 V/µs' },
    { param: 'CMRR Pole (−3 dB)', spec: '—', measured: '≈ 125 MHz' },
    { param: 'Supply Current', spec: '—', measured: '656 µA' },
  ];

  return (
    <>
      <ProjectLayout
        title="Folded Cascode Op-Amp"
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
                      width={1200}
                      height={675}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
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
          <p>A unity-gain-stable, single-stage folded cascode operational amplifier designed from scratch and simulated in PSpice. Every transistor was sized by hand using gm/Id design charts to hit gain, phase margin, and slew rate targets at low bias current.</p>
        </Section>

        <Section title="Objectives">
          <ul className="list-disc pl-5 space-y-2">
            <li>Achieve DC differential gain above 70 dB</li>
            <li>Maintain phase margin above 60° at the unity-gain frequency</li>
            <li>Meet a slew rate target of 25.2 V/µs</li>
            <li>Maximize gain–bandwidth product while minimizing bias current</li>
          </ul>
        </Section>

        <Section title="Outcomes & Contributions">
          <ul className="list-disc pl-5 space-y-2">
            <li>Sized all 16 MOSFETs (W and L) from the target slew rate and a gm/Id of ~20 V⁻¹ on the input pair</li>
            <li>Split gain evenly between the PMOS input stage and NMOS common-gate stage, with intrinsic gain ~2× each stage&apos;s share</li>
            <li>Built a PMOS cascode current mirror load (L = 2× the cascode devices) with V<sub>GS</sub> = 1 V for near-zero output offset</li>
            <li>Ran DC operating point, AC, CMRR, and transient simulations, iterating widths until specs closed</li>
            <li>Verified the amplifier as a unity-gain buffer with a 0.5 V pulse input</li>
            <li>Benchmarked against a two-stage op-amp from an earlier assignment: matched GBW (27.9 vs 27.8 MHz) and gained ~4.4 dB of DC gain with no compensation network, at 2.6× the supply current</li>
          </ul>
        </Section>

        <Section title="Results">
          <div className="overflow-hidden rounded-md border-2 border-stone-900 dark:border-stone-50">
            <table className="w-full text-sm">
              <thead className="bg-stone-900 text-stone-50 dark:bg-stone-50 dark:text-stone-900">
                <tr>
                  <th className="px-3 py-2 text-left font-semibold">Parameter</th>
                  <th className="px-3 py-2 text-left font-semibold">Target</th>
                  <th className="px-3 py-2 text-left font-semibold">Measured</th>
                </tr>
              </thead>
              <tbody className="text-stone-700 dark:text-stone-300">
                {results.map((r) => (
                  <tr key={r.param} className="border-t border-stone-300 dark:border-stone-700">
                    <td className="px-3 py-2 font-medium text-stone-900 dark:text-stone-50">{r.param}</td>
                    <td className="px-3 py-2">{r.spec}</td>
                    <td className="px-3 py-2">{r.measured}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-stone-700 dark:text-stone-300">
            Slew rate landed about 7% under target; all other specs were met.
          </p>
        </Section>

        <Section title="Technical Details & Skills">
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Topology</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">PMOS differential pair, NMOS common-gate fold, PMOS cascode current mirror, 5 pF load</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Analysis</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">gm/Id Sizing, DC Bias, AC/Bode, CMRR, Transient, Slew Rate</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Tools</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">Cadence PSpice</p>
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
              width={1900}
              height={1000}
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