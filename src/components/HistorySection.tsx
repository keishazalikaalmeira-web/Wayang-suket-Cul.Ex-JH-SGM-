import { useState } from 'react';
import { HISTORICAL_ERAS } from '../data/wayangData';

export function HistorySection() {
  const [activeEraId, setActiveEraId] = useState<string>(HISTORICAL_ERAS[0].id);
  const currentEra = HISTORICAL_ERAS.find((era) => era.id === activeEraId) ?? HISTORICAL_ERAS[0];

  return (
    <section id="history" className="py-16 sm:py-24 border-b border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#78716C] mb-2">
            01. History & Living Heritage
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] [text-wrap:balance]">
            From Pasture Grass to Cultural Stage
          </h2>
        </div>

        {/* Asymmetric 70 / 30 Reading Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Essay Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="max-w-prose space-y-5 text-base leading-[1.75] text-[#292524]">
              <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#14532D]">
                Unlike ornate <em>Wayang Kulit</em> carved from water-buffalo parchment and gilded
                for royal courts, <strong>Wayang Suket</strong> (literally “grass puppet”) was born
                from everyday resourcefulness in rural Java. In villages where formal shadow theater
                sets were unattainable, elders and young herders braided wild wetland grass into
                expressive mythic heroes right beside irrigation canals and rice terraces.
              </p>

              <p>
                What began as spontaneous folk storytelling evolved into a recognized art form
                during the 1990s through Purbalingga master <strong>Mbah Gepuk</strong>, whose
                tightly knotted figures demonstrated remarkable durability and grace. Later,
                Surakarta performance artist <strong>Ki Slamet Gundono</strong> propelled grass
                puppets onto international stages—using their fragile, organic silhouette to speak
                about ecology, humility, and ordinary human dignity.
              </p>
            </div>

            {/* Clean Editorial Pull Quote (top & bottom hairlines, no thick left bar) */}
            <blockquote className="py-7 my-8 border-y border-[#D6CEBE] max-w-prose">
              <p className="font-serif italic text-xl sm:text-2xl leading-snug text-[#1C1917]">
                “Grass is stepped upon yet continues to grow; woven into a puppet, it reminds us
                that wisdom does not require gold or royal leather—only attentive hands and a story
                worth sharing.”
              </p>
              <footer className="mt-3 text-xs font-mono uppercase tracking-wider text-[#57534E]">
                Javanese Folk Craft Philosophy · Pentingsari Oral Tradition
              </footer>
            </blockquote>

            {/* Interactive Timeline Stage */}
            <div className="pt-2">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                  Interactive Chronology
                </h3>
                <span className="text-xs font-mono text-[#78716C] tabular-nums">
                  {HISTORICAL_ERAS.findIndex((e) => e.id === currentEra.id) + 1} /{' '}
                  {HISTORICAL_ERAS.length} Eras
                </span>
              </div>

              {/* Segmented Era Selector */}
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-[#EFEAE0] rounded-xl border border-[#E2DBC9]"
                role="tablist"
                aria-label="Historical eras of Wayang Suket"
              >
                {HISTORICAL_ERAS.map((era, idx) => {
                  const isActive = era.id === currentEra.id;
                  return (
                    <button
                      key={era.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveEraId(era.id)}
                      className={`px-3 py-2.5 text-left rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                        isActive
                          ? 'bg-[#FBF9F5] text-[#1C1917] shadow-sm border border-[#D6CEBE]'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      <span className="block text-[11px] font-mono text-[#78716C] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="block text-xs font-semibold truncate mt-0.5">
                        {era.period}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Era Detail Panel */}
              <div className="mt-5 p-6 sm:p-7 rounded-xl bg-[#F3EFE6] border border-[#E2DBC9]">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#57534E] mb-2">
                  <span>{currentEra.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentEra.location}</span>
                </div>
                <h4 className="font-serif text-2xl font-medium text-[#1C1917]">
                  {currentEra.title}
                </h4>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#44403C]">
                  {currentEra.summary}
                </p>

                <dl className="mt-6 pt-5 border-t border-[#D6CEBE] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                      Key Stewards
                    </dt>
                    <dd className="mt-1 font-medium text-[#1C1917]">{currentEra.keyFigures}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                      Cultural Milestone
                    </dt>
                    <dd className="mt-1 font-medium text-[#1C1917]">{currentEra.culturalShift}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Right Margin Curatorial Notes */}
          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="p-6 rounded-xl bg-[#F3EFE6] border border-[#E2DBC9]">
              <p className="text-xs font-mono uppercase tracking-widest text-[#78716C] mb-4">
                Archival Comparison
              </p>
              <h3 className="font-serif text-xl font-medium text-[#1C1917] mb-4">
                Wayang Kulit vs. Wayang Suket
              </h3>

              <dl className="divide-y divide-[#D6CEBE] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Primary Medium</dt>
                  <dd className="font-medium text-[#1C1917] text-right">
                    Mendong grass vs. Buffalo hide
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Construction Method</dt>
                  <dd className="font-medium text-[#1C1917] text-right">
                    Continuous knotting vs. Chisel carving
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Production Time</dt>
                  <dd className="font-medium text-[#1C1917] text-right tabular-nums">
                    1–2 hours vs. Several weeks
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Social Origin</dt>
                  <dd className="font-medium text-[#1C1917] text-right">
                    Agrarian folk craft vs. Court patronage
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Lifecycle</dt>
                  <dd className="font-medium text-[#1C1917] text-right">
                    Compostable & renewable
                  </dd>
                </div>
              </dl>
            </div>

            <div className="p-6 rounded-xl bg-[#14532D] text-[#FBF9F5]">
              <p className="text-xs font-mono uppercase tracking-widest text-[#BBF7D0]/80 mb-2">
                UNESCO & National Recognition
              </p>
              <p className="font-serif text-lg font-medium leading-snug">
                Indonesian Wayang Tradition & Purbalingga Grass Craft
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#ECFDF5]/90">
                Indonesian Wayang puppetry was proclaimed a Masterpiece of the Oral and Intangible
                Heritage of Humanity by UNESCO in 2003, and Purbalingga’s Wayang Suket is officially
                listed in Indonesia’s National Intangible Cultural Heritage inventory.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
