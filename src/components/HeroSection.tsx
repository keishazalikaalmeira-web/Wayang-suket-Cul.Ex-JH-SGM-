import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/wayangData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onStartWeaving: () => void;
  onExploreHistory: () => void;
}

const CURATORIAL_FACTS = [
  { label: 'Cultural Origin', value: 'Purbalingga & Central Java' },
  { label: 'Primary Fiber', value: 'Mendong Grass (Fimbristylis globulosa)' },
  { label: 'Field Expedition', value: 'Desa Wisata Pentingsari, Sleman' },
  { label: 'Student Exhibition', value: 'Sekolah Global Mandiri Jakarta' },
];

export function HeroSection({ onStartWeaving, onExploreHistory }: HeroSectionProps) {
  return (
    <section id="overview" className="pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Two-column editorial marquee with stretch balance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-[#57534E] mb-4">
                Exhibition Archive · Cul.Ex Yogyakarta · Sekolah Global Mandiri Jakarta
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] tracking-tight text-[#1C1917] [text-wrap:balance] max-w-xl">
                The Living Art of Wayang Suket
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#44403C] max-w-xl">
                How wild river sedge becomes Javanese shadow theater. Explore centuries of rural
                storytelling, study the botanical anatomy of sun-cured <em>mendong</em> grass, and
                weave your own articulated puppet inspired by our Cultural Exploration in Pentingsari
                Village.
              </p>

              {/* Cul.Ex 2026 Emblem & Motto (no background, separate from top-left school logo) */}
              <div className="mt-6 flex items-center gap-5">
                <img
                  src="/assets/culex-2026.png"
                  alt="Cul.Ex Culture Exploration 2026 emblem"
                  className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_2px_6px_rgba(28,25,23,0.18)] shrink-0"
                />
                <img
                  src="/assets/culex-motto.png"
                  alt="Embracing Culture, Shaping Leaders"
                  className="h-20 sm:h-24 w-auto object-contain shrink-0"
                />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5DFD3] flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartWeaving}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
              >
                <span>Open Weaving Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreHistory}
                className="inline-flex items-center px-5 py-3 text-sm font-medium text-[#1C1917] bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#D6CEBE] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              >
                Read Historical Essay
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#E5DFD3] bg-[#EBE6DF]">
                <ResilientImage
                  src={IMAGES.heroWayang}
                  alt="Hand-woven Javanese Wayang Suket puppet resting on a woven bamboo mat beside dried golden mendong grass stalks"
                  className="w-full h-full lg:h-full object-cover"
                  aspectClassName="h-full min-h-[320px]"
                  fallbackTitle="Wayang Suket Exhibition Plate"
                />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                Fig. 1 — Archival study of a hand-braided Wayang Suket puppet crafted from cured
                mendong grass stalks and mounted on split bamboo.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column curatorial fact strip below hero split */}
        <div className="mt-12 pt-8 border-t border-[#E5DFD3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CURATORIAL_FACTS.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                {fact.label}
              </p>
              <p className="text-sm font-medium text-[#1C1917]">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
