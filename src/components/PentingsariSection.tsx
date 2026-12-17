import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES, PENTINGSARI_TABS } from '../data/wayangData';
import { ResilientImage } from './ResilientImage';

const WORKSHOP_PHOTOS = [
  {
    src: '/assets/aistudio/SYI09802_1166f3f4.jpeg',
    alt: 'Pak Maryanto holding dried grass stalks while guiding Sekolah Global Mandiri Jakarta students in making Wayang Suket',
    kicker: 'Workshop Mentor · Desa Pentingsari',
    title: 'Pak Maryanto',
    description:
      'Guiding our Cul.Ex students step by step on how to weave dried grass into Wayang Suket.',
    caption:
      'Fig. 5a — Pak Maryanto demonstrating Wayang Suket weaving techniques to Sekolah Global Mandiri Jakarta students during Cul.Ex.',
  },
  {
    src: '/assets/aistudio/SYI09821_79ad01bf.jpeg',
    alt: 'Pak Maryanto sitting on woven mats teaching Sekolah Global Mandiri Jakarta students how to weave Wayang Suket together',
    kicker: 'Hands-On Session · Cul.Ex Yogyakarta',
    title: 'Weaving Together on the Mats',
    description:
      'Sekolah Global Mandiri Jakarta students following Pak Maryanto’s folding knots in Pentingsari.',
    caption:
      'Fig. 5b — Pak Maryanto guiding Sekolah Global Mandiri Jakarta students side by side during the evening weaving workshop.',
  },
];

const REFLECTION_STORAGE_KEY = 'sgm_culex_pentingsari_reflection_v1';

interface ReflectionNote {
  studentName: string;
  gradeOrGroup: string;
  takeaway: string;
}

const DEFAULT_REFLECTION: ReflectionNote = {
  studentName: 'Cultural Explorer',
  gradeOrGroup: 'Sekolah Global Mandiri Jakarta · Cul.Ex Yogyakarta',
  takeaway:
    'Sitting inside the Pentingsari joglo and braiding mendong grass taught me that sustainability and art belong together—patience turns simple natural stalks into living culture.',
};

export function PentingsariSection() {
  const [activeTabId, setActiveTabId] = useState<string>(PENTINGSARI_TABS[0].id);
  const [reflection, setReflection] = useState<ReflectionNote>(() => {
    try {
      const raw = localStorage.getItem(REFLECTION_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ReflectionNote) : DEFAULT_REFLECTION;
    } catch {
      return DEFAULT_REFLECTION;
    }
  });
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<ReflectionNote>(reflection);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const galleryTrackRef = useRef<HTMLDivElement>(null);

  const scrollToPhoto = (index: number) => {
    const track = galleryTrackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(WORKSHOP_PHOTOS.length - 1, index));
    track.scrollTo({
      left: clamped * track.clientWidth,
      behavior: 'smooth',
    });
    setActivePhotoIndex(clamped);
  };

  const handleGalleryScroll = () => {
    const track = galleryTrackRef.current;
    if (!track || track.clientWidth === 0) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== activePhotoIndex) {
      setActivePhotoIndex(index);
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(REFLECTION_STORAGE_KEY, JSON.stringify(reflection));
    } catch {
      // Ignore storage errors
    }
  }, [reflection]);

  const currentTab =
    PENTINGSARI_TABS.find((tab) => tab.id === activeTabId) ?? PENTINGSARI_TABS[0];

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    setReflection({
      studentName: draft.studentName.trim() || DEFAULT_REFLECTION.studentName,
      gradeOrGroup: draft.gradeOrGroup.trim() || DEFAULT_REFLECTION.gradeOrGroup,
      takeaway: draft.takeaway.trim() || DEFAULT_REFLECTION.takeaway,
    });
    setIsEditing(false);
  };

  return (
    <section id="pentingsari" className="py-16 sm:py-24 border-b border-[#E5DFD3] bg-[#F6F2E9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#78716C] mb-2">
              04. Cul.Ex Field Report · Sekolah Global Mandiri Jakarta
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] [text-wrap:balance]">
              Cultural Exploration at Desa Pentingsari
            </h2>
            <p className="mt-3 text-base text-[#44403C] leading-relaxed">
              Documenting our immersive learning journey on the slopes of Mount Merapi—where
              village artisans shared the living craft of Wayang Suket with visiting students from
              Jakarta.
            </p>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <img
              src="/assets/culex-2026.png"
              alt="Cul.Ex Culture Exploration 2026 emblem"
              className="h-24 sm:h-28 w-auto object-contain drop-shadow-[0_2px_6px_rgba(28,25,23,0.18)]"
            />
            <img
              src="/assets/culex-motto.png"
              alt="Embracing Culture, Shaping Leaders"
              className="h-24 sm:h-28 w-auto object-contain"
            />
          </div>
        </div>

        {/* Two-Column Documentary Showcase: Pentingsari Joglo + Mentor Pak Maryanto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-stretch">
          <figure className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 rounded-xl overflow-hidden border border-[#D6CEBE] aspect-[16/10] w-full bg-[#EBE6DF]">
              <ResilientImage
                src={IMAGES.pentingsariPavilion}
                alt="Traditional Javanese joglo pavilion in Pentingsari eco-cultural village with Mount Merapi in the distance"
                className="w-full h-full object-cover"
                aspectClassName="aspect-[16/10]"
                fallbackTitle="Desa Wisata Pentingsari Pavilion"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5 sm:p-8">
                <div className="max-w-xl text-[#FBF9F5]">
                  <p className="text-xs font-mono uppercase tracking-widest text-[#E7DED1]">
                    Umbulharjo, Cangkringan · Sleman, Yogyakarta
                  </p>
                  <p className="mt-1.5 font-serif text-lg sm:text-2xl font-medium leading-snug">
                    Where eco-tourism, traditional gamelan, and grass puppetry thrive beneath Mount
                    Merapi.
                  </p>
                </div>
              </div>
            </div>
            <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E]">
              Fig. 4 — Traditional open-air joglo pavilion in Pentingsari Village hosting cultural
              workshops for Sekolah Global Mandiri Jakarta.
            </figcaption>
          </figure>

          <figure className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 rounded-xl overflow-hidden border border-[#D6CEBE] aspect-[4/3] lg:aspect-auto w-full bg-[#EBE6DF]">
              {/* Horizontal snap-scroll container: Pak Maryanto first, scroll left for group session */}
              <div
                ref={galleryTrackRef}
                onScroll={handleGalleryScroll}
                className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                aria-label="Pak Maryanto workshop photo gallery"
              >
                {WORKSHOP_PHOTOS.map((photo) => (
                  <div
                    key={photo.src}
                    className="relative w-full h-full shrink-0 snap-start"
                  >
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover object-top"
                      aspectClassName="aspect-[4/3]"
                      fallbackTitle={photo.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex items-end p-5 sm:p-6">
                      <div className="text-[#FBF9F5] pr-16">
                        <p className="text-xs font-mono uppercase tracking-widest text-[#E7DED1]">
                          {photo.kicker}
                        </p>
                        <p className="mt-1 font-serif text-lg sm:text-xl font-medium leading-snug">
                          {photo.title}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-[#E7DED1]/90 leading-relaxed">
                          {photo.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Left / Right Scroll Controls */}
              <div className="absolute bottom-5 right-5 flex items-center gap-1.5 z-10">
                <button
                  type="button"
                  onClick={() => scrollToPhoto(activePhotoIndex - 1)}
                  disabled={activePhotoIndex === 0}
                  aria-label="Previous workshop photo"
                  className="w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 disabled:opacity-35 text-[#FBF9F5] flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer disabled:cursor-default"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToPhoto(activePhotoIndex + 1)}
                  disabled={activePhotoIndex === WORKSHOP_PHOTOS.length - 1}
                  aria-label="Next workshop photo"
                  className="w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 disabled:opacity-35 text-[#FBF9F5] flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer disabled:cursor-default"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <figcaption className="mt-2.5 flex items-start justify-between gap-4 text-xs font-serif italic text-[#57534E]">
              <span>{WORKSHOP_PHOTOS[activePhotoIndex].caption}</span>
              <span className="font-mono not-italic text-[11px] text-[#78716C] whitespace-nowrap shrink-0 tabular-nums">
                {activePhotoIndex + 1} / {WORKSHOP_PHOTOS.length} · Scroll left
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Interactive Field Notes + Student Reflection Journal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Field Note Tabs */}
          <div className="lg:col-span-7 rounded-xl bg-[#FBF9F5] border border-[#E2DBC9] p-6 sm:p-8">
            <div
              className="flex flex-wrap gap-2 pb-5 border-b border-[#E5DFD3]"
              role="tablist"
              aria-label="Pentingsari field report sections"
            >
              {PENTINGSARI_TABS.map((tab) => {
                const isActive = tab.id === currentTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#14532D] text-[#FBF9F5]'
                        : 'bg-[#F3EFE6] text-[#44403C] hover:bg-[#EAE3D5]'
                    }`}
                  >
                    {tab.index}. {tab.title}
                  </button>
                );
              })}
            </div>

            <div className="pt-6">
              <p className="text-xs font-mono uppercase tracking-wider text-[#92400E]">
                {currentTab.subtitle}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#1C1917]">
                {currentTab.title}
              </h3>

              <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#292524]">
                {currentTab.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <dl className="mt-6 pt-5 border-t border-[#E5DFD3] grid grid-cols-1 sm:grid-cols-3 gap-4">
                {currentTab.highlights.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#1C1917]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Customizable Cul.Ex Student Reflection Card */}
          <div className="lg:col-span-5 rounded-xl bg-[#FBF9F5] border border-[#E2DBC9] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5DFD3]">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
                  Personal Field Log
                </p>
                <h3 className="font-serif text-xl font-medium text-[#1C1917] mt-0.5">
                  Cul.Ex Reflection Note
                </h3>
              </div>
              {!isEditing && (
                <button
                  type="button"
                  onClick={() => {
                    setDraft(reflection);
                    setIsEditing(true);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#D6CEBE] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Edit Note
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSaveReflection} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1"
                  >
                    Your Name
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={draft.studentName}
                    onChange={(e) => setDraft({ ...draft, studentName: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-[#F6F2E9] border border-[#D6CEBE] rounded-lg text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="student-group"
                    className="block text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1"
                  >
                    Class / Expedition Group
                  </label>
                  <input
                    id="student-group"
                    type="text"
                    value={draft.gradeOrGroup}
                    onChange={(e) => setDraft({ ...draft, gradeOrGroup: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-[#F6F2E9] border border-[#D6CEBE] rounded-lg text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="student-takeaway"
                    className="block text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1"
                  >
                    Reflection on Pentingsari & Wayang Suket
                  </label>
                  <textarea
                    id="student-takeaway"
                    rows={4}
                    value={draft.takeaway}
                    onChange={(e) => setDraft({ ...draft, takeaway: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-[#F6F2E9] border border-[#D6CEBE] rounded-lg text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                  />
                </div>
                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
                  >
                    Save Reflection
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 text-xs font-medium text-[#44403C] bg-[#F3EFE6] hover:bg-[#EAE3D5] rounded-lg transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-5 space-y-4">
                <p className="font-serif italic text-lg leading-relaxed text-[#1C1917]">
                  “{reflection.takeaway}”
                </p>
                <div className="pt-4 border-t border-[#E5DFD3] text-sm">
                  <p className="font-medium text-[#1C1917]">{reflection.studentName}</p>
                  <p className="text-xs text-[#57534E] mt-0.5">{reflection.gradeOrGroup}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
