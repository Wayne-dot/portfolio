'use client';

import { useState } from 'react';
import ProjectLayout, { Section } from '@/components/ProjectLayout';
import Image from 'next/image';

export default function ImageCaptioningProject() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: '/captioning-bleu.png', alt: 'BLEU scores, greedy vs beam search', label: 'BLEU Scores' },
    { src: '/captioning-loss.png', alt: 'Training and validation loss per epoch', label: 'Loss per Epoch' },
    { src: '/captioning-accuracy.png', alt: 'Next-word accuracy per epoch', label: 'Next-Word Accuracy' },
  ];

  const bleu = [
    { decoding: 'Greedy', b1: '0.564', b2: '0.380', b3: '0.250', b4: '0.166' },
    { decoding: 'Beam search (k=3)', b1: '0.585', b2: '0.406', b3: '0.276', b4: '0.188' },
  ];

  return (
    <>
      <ProjectLayout
        title="Image Captioning"
        visualContent={
          <div className="space-y-6">
            {/* Demo Video */}
            <div className="overflow-hidden rounded-md border-2 border-stone-900 dark:border-stone-50">
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube.com/embed/AZBrQZliMJo"
                  title="Image Captioning Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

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
                      width={1440}
                      height={840}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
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
          <p>A deep learning model that looks at a photo and writes a natural-language caption for it, one word at a time. A frozen MobileNetV2 encoder extracts image features and an LSTM decoder generates the caption, served through a local Flask demo app.</p>
        </Section>

        <Section title="Objectives">
          <ul className="list-disc pl-5 space-y-2">
            <li>Combine CNN transfer learning with LSTM sequence generation in one end-to-end model</li>
            <li>Generate grammatically coherent, relevant captions for unseen images</li>
            <li>Evaluate quantitatively with BLEU-1 to BLEU-4 on a held-out test split</li>
            <li>Ship a working upload-and-caption demo app</li>
          </ul>
        </Section>

        <Section title="Outcomes & Contributions">
          <ul className="list-disc pl-5 space-y-2">
            <li>Built the full pipeline on Flickr8k: caption cleaning, vocabulary, train/val/test splits, and a data generator</li>
            <li>Pre-extracted and cached 1280-d MobileNetV2 features so decoder epochs run without repeating CNN forward passes</li>
            <li>Trained an LSTM(512) decoder with teacher forcing, initialized from the projected image vector, with padding masked out of the loss</li>
            <li>Implemented greedy and beam-search decoding that blocks repeated trigrams and never emits special tokens</li>
            <li>Reached BLEU-4 of 0.188 with beam search (k=3), up from 0.166 with greedy</li>
            <li>Built a Flask app that takes an uploaded image and returns it with the generated caption</li>
          </ul>
        </Section>

        <Section title="Results">
          <div className="overflow-x-auto rounded-md border-2 border-stone-900 dark:border-stone-50">
            <table className="w-full text-sm">
              <thead className="bg-stone-900 text-stone-50 dark:bg-stone-50 dark:text-stone-900">
                <tr>
                  <th className="px-3 py-2 text-left font-semibold">Decoding</th>
                  <th className="px-3 py-2 text-left font-semibold">BLEU-1</th>
                  <th className="px-3 py-2 text-left font-semibold">BLEU-2</th>
                  <th className="px-3 py-2 text-left font-semibold">BLEU-3</th>
                  <th className="px-3 py-2 text-left font-semibold">BLEU-4</th>
                </tr>
              </thead>
              <tbody className="text-stone-700 dark:text-stone-300">
                {bleu.map((r) => (
                  <tr key={r.decoding} className="border-t border-stone-300 dark:border-stone-700">
                    <td className="px-3 py-2 font-medium text-stone-900 dark:text-stone-50">{r.decoding}</td>
                    <td className="px-3 py-2">{r.b1}</td>
                    <td className="px-3 py-2">{r.b2}</td>
                    <td className="px-3 py-2">{r.b3}</td>
                    <td className="px-3 py-2">{r.b4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-stone-700 dark:text-stone-300">
            1,011 test images, corpus BLEU against 5 human captions each. Best validation loss 2.696 (epoch 19), ~42% validation next-word accuracy.
          </p>
          <ul className="mt-3 list-disc pl-5 space-y-1 text-sm text-stone-700 dark:text-stone-300">
            <li>&ldquo;two dogs are playing in the grass&rdquo;</li>
            <li>&ldquo;a black and white dog jumps over a hurdle&rdquo;</li>
            <li>&ldquo;a young girl in a pink shirt is playing in a fountain&rdquo;</li>
          </ul>
        </Section>

        <Section title="Technical Details & Skills">
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Model</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">MobileNetV2 Encoder (frozen), Embedding 256, LSTM 512, Dropout 0.5, Adam 1e-3, Teacher Forcing, Beam Search</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Data & Evaluation</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">Flickr8k (8k images, 40k captions), Transfer Learning, BLEU-1 to BLEU-4</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900 dark:text-stone-50">Tools</h3>
              <p className="text-sm text-stone-700 dark:text-stone-300">TensorFlow/Keras, NumPy, Pandas, NLTK, Flask</p>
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
              width={1440}
              height={840}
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