interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="py-12 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-lg font-medium text-[#1C1917]">Wayang Suket Archive</p>
          <p className="text-sm text-[#57534E] mt-1">
            Cultural Exploration (Cul.Ex) Exhibition · Desa Wisata Pentingsari, Yogyakarta ·
            Sekolah Global Mandiri Jakarta
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-sm text-[#57534E]" aria-label="Footer">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'history', label: 'History' },
            { id: 'craft', label: 'Craft' },
            { id: 'studio', label: 'Weaving Studio' },
            { id: 'pentingsari', label: 'Pentingsari' },
            { id: 'quiz', label: 'Quiz' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="hover:text-[#1C1917] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
