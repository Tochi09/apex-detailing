import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className="relative w-full max-w-4xl mx-auto aspect-[16/9] rounded-2xl overflow-hidden border border-zinc-800 select-none mb-12 shadow-2xl">
      {/* AFTER Image & Pill (Clipped to the right side of the slider line) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
      >
        <img
          src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1400&q=85"
          alt="After 9H Ceramic Coating"
          className="w-full h-full object-cover"
        />
        <span className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 bg-amber-500 text-zinc-950 text-[9px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full z-10 whitespace-nowrap">
          AFTER<span className="hidden sm:inline">: 9H CERAMIC GLOSS</span>
        </span>
      </div>

      {/* BEFORE Image & Pill (Clipped to the left side of the slider line) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img
          src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1400&q=85"
          alt="Before Paint Correction"
          className="w-full h-full object-cover brightness-75 contrast-75 saturate-50 blur-[0.5px]"
        />
        <span className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 bg-zinc-950/90 text-zinc-300 border border-zinc-700 text-[9px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full whitespace-nowrap">
          BEFORE<span className="hidden sm:inline">: OXIDIZED & SWIRLED</span>
        </span>
      </div>

      {/* Vertical Divider Line & Handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-amber-500 z-20 pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center shadow-lg">
          <MoveHorizontal className="w-5 h-5" />
        </div>
      </div>

      {/* Invisible Range Input for Smooth Mouse & Touch Dragging */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPos}
        onChange={(e) => setSliderPos(Number(e.target.value))}
        aria-label="Before and after comparison slider"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
      />
    </div>
  );
}