'use client';
import { toPng } from 'html-to-image';
import { useRef } from 'react';

export default function LogoCapture() {
  const ref = useRef<HTMLDivElement>(null);

  const downloadLogo = async () => {
    if (ref.current === null) return;

    try {
      // Wait for fonts to load
      await document.fonts.ready;

      const dataUrl = await toPng(ref.current, {
        cacheBust: true,
        // Optional: improve quality
        pixelRatio: 2,
        // Ensure background is included
        style: {
          backgroundColor: 'transparent',
        },
      });

      const link = document.createElement('a');
      link.download = 'logo.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to generate image:', err);
    }
  };

  return (
    <div>
      {/* Make sure fonts are preloaded or loaded in _document.tsx or layout */}
      <div ref={ref} className="p-8 bg-black">
        <span className="font-bold block text-white font-Oughter text-[2rem] translate-y-[8px] text-center z-[1000] sm:text-[3rem] sm:translate-y-[20px]">
          in<span className="text-[2.5rem] font-klaxon-smooth sm:text-[3.5rem]">A</span>r
        </span>
      </div>

      <button
        onClick={downloadLogo}
        className="mt-4 bg-black text-white px-4 py-2 rounded"
      >
        Download as PNG
      </button>
    </div>
  );
}