import { useState } from 'react';
import { ANATOMY_HOTSPOTS, IMAGES, PROCESS_STAGES } from '../data/wayangData';
import { ResilientImage } from './ResilientImage';

export function MaterialCraftSection() {
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(ANATOMY_HOTSPOTS[0].id);
  const activeHotspot =
    ANATOMY_HOTSPOTS.find((spot) => spot.id === selectedHotspotId) ?? ANATOMY_HOTSPOTS[0];

  return (
    <section id="craft" className="py-16 sm:py-24 border-b border-[#E5DFD3] bg-[#F6F2E9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#78716C] mb-2">
            02. Botanical Material & Craft Anatomy
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] [text-wrap:balance]">
            Inside the Weave of Mendong Grass
          </h2>
          <p className="mt-3 text-base text-[#44403C] leading-relaxed">
            Every Wayang Suket figure relies on structural tension rather than glue. Select a
            numbered anatomical zone below to inspect how Javanese artisans turn dried wetland sedge
            into an articulated shadow puppet.
          </p>
        </div>

        {/* Interactive Anatomy Diagram + Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Interactive SVG Diagram Canvas */}
          <div className="lg:col-span-7 rounded-xl bg-[#FBF9F5] border border-[#E2DBC9] p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono text-[#78716C] pb-4 border-b border-[#E5DFD3]">
              <span>Interactive Specimen Plate · Tap Any Node</span>
              <span>Scale 1:4</span>
            </div>

            <div className="relative w-full max-w-md mx-auto my-6 aspect-[4/5]">
              {/* Stylized Anatomical Blueprint SVG */}
              <svg
                viewBox="0 0 320 400"
                className="w-full h-full"
                aria-label="Wayang Suket anatomy diagram"
              >
                <defs>
                  <pattern id="anatomy-weave" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path
                      d="M 0 5 L 10 5 M 5 0 L 5 10"
                      stroke="#A17B38"
                      strokeWidth="1.1"
                      strokeOpacity="0.45"
                    />
                  </pattern>
                </defs>

                {/* Subtle archival grid */}
                <rect x="20" y="16" width="280" height="368" rx="12" fill="#F8F4EC" stroke="#E5DFD3" />
                <line x1="160" y1="24" x2="160" y2="376" stroke="#E2DBC9" strokeDasharray="4 4" />

                {/* Gapit bamboo spine */}
                <rect x="157" y="45" width="6" height="330" rx="3" fill="#8C6239" />

                {/* Makuta Crown */}
                <path
                  d="M142 82 C135 52, 175 34, 190 54 C196 63, 182 76, 172 82 Z"
                  fill="#C49A45"
                  stroke="#785118"
                  strokeWidth="2"
                />
                <path
                  d="M142 82 C135 52, 175 34, 190 54 C196 63, 182 76, 172 82 Z"
                  fill="url(#anatomy-weave)"
                />

                {/* Pasuryan Head */}
                <path
                  d="M140 82 L172 82 L175 112 L152 126 L124 110 L132 96 Z"
                  fill="#D4AF63"
                  stroke="#785118"
                  strokeWidth="2"
                />
                <path
                  d="M140 82 L172 82 L175 112 L152 126 L124 110 L132 96 Z"
                  fill="url(#anatomy-weave)"
                />

                {/* Badan Torso */}
                <path
                  d="M128 134 L192 134 L182 224 L138 224 Z"
                  fill="#C49A45"
                  stroke="#785118"
                  strokeWidth="2"
                />
                <path
                  d="M128 134 L192 134 L182 224 L138 224 Z"
                  fill="url(#anatomy-weave)"
                />

                {/* Lower Kain */}
                <path
                  d="M138 224 L182 224 L196 300 L124 300 Z"
                  fill="#B08735"
                  stroke="#785118"
                  strokeWidth="2"
                />
                <path
                  d="M138 224 L182 224 L196 300 L124 300 Z"
                  fill="url(#anatomy-weave)"
                />

                {/* Left Arm */}
                <path
                  d="M128 142 L94 185 L108 240"
                  fill="none"
                  stroke="#B08735"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M128 142 L94 185 L108 240"
                  fill="none"
                  stroke="#785118"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Right Arm + Tuding Stick */}
                <path
                  d="M192 142 L236 176 L224 236"
                  fill="none"
                  stroke="#B08735"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M192 142 L236 176 L224 236"
                  fill="none"
                  stroke="#785118"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line x1="224" y1="236" x2="236" y2="352" stroke="#8C6239" strokeWidth="3.5" />
              </svg>

              {/* Interactive Numbered Hotspot Buttons */}
              {ANATOMY_HOTSPOTS.map((spot, idx) => {
                const isSelected = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspotId(spot.id)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={`Inspect ${spot.label}`}
                    aria-pressed={isSelected}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute w-9 h-9 rounded-full font-mono text-xs font-semibold flex items-center justify-center transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D] ${
                      isSelected
                        ? 'bg-[#14532D] text-[#FBF9F5] scale-110 shadow-md ring-4 ring-[#14532D]/20'
                        : 'bg-[#FBF9F5] text-[#1C1917] border-2 border-[#92400E] hover:scale-105'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-[#E5DFD3]">
              {ANATOMY_HOTSPOTS.map((spot, idx) => {
                const isSelected = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspotId(spot.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#14532D] text-[#FBF9F5]'
                        : 'bg-[#EFEAE0] text-[#44403C] hover:bg-[#E2DBC9]'
                    }`}
                  >
                    {idx + 1}. {spot.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Anatomy Inspector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="p-6 sm:p-8 rounded-xl bg-[#FBF9F5] border border-[#E2DBC9] flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#92400E]">
                  Anatomical Component · {activeHotspot.javaneseTerm}
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#1C1917]">
                  {activeHotspot.label}
                </h3>

                <div className="mt-6 space-y-5">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1.5">
                      Weaving Technique
                    </h4>
                    <p className="text-sm sm:text-base leading-relaxed text-[#292524]">
                      {activeHotspot.technique}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E5DFD3]">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1.5">
                      Cultural & Symbolic Meaning
                    </h4>
                    <p className="text-sm sm:text-base leading-relaxed text-[#292524]">
                      {activeHotspot.meaning}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5DFD3] text-xs font-mono text-[#78716C]">
                Botanical specimen: Fimbristylis globulosa (Cyperaceae)
              </div>
            </div>
          </div>
        </div>

        {/* 4-Stage Material Processing & Documentary Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="p-5 rounded-xl bg-[#FBF9F5] border border-[#E2DBC9] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#78716C] mb-3">
                    <span>Stage {stage.step}</span>
                    <span>{stage.duration}</span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#1C1917]">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure>
              <div className="rounded-xl overflow-hidden border border-[#E2DBC9] aspect-[4/3] bg-[#EBE6DF]">
                <ResilientImage
                  src={IMAGES.mendongHarvest}
                  alt="Freshly harvested green and sun-dried golden mendong grass stalks drying on a bamboo rack"
                  className="w-full h-full object-cover"
                  aspectClassName="aspect-[4/3]"
                  fallbackTitle="Mendong Sun-Curing Rack"
                />
              </div>
              <figcaption className="mt-2 text-xs font-serif italic text-[#57534E]">
                Fig. 2 — Sun-curing mendong grass transitions chlorophyll green into golden,
                tear-resistant fibers.
              </figcaption>
            </figure>

            <figure>
              <div className="rounded-xl overflow-hidden border border-[#E2DBC9] aspect-[4/3] bg-[#EBE6DF]">
                <ResilientImage
                  src={IMAGES.artisanHands}
                  alt="Close-up of Javanese artisan hands braiding dried mendong grass into a Wayang Suket puppet"
                  className="w-full h-full object-cover"
                  aspectClassName="aspect-[4/3]"
                  fallbackTitle="Interlocking Grass Braid"
                />
              </div>
              <figcaption className="mt-2 text-xs font-serif italic text-[#57534E]">
                Fig. 3 — Continuous hand-knotting builds the puppet torso without synthetic glues.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
