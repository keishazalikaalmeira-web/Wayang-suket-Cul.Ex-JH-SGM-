import { CulturalQuiz } from './components/CulturalQuiz';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HistorySection } from './components/HistorySection';
import { MaterialCraftSection } from './components/MaterialCraftSection';
import { Navbar } from './components/Navbar';
import { PentingsariSection } from './components/PentingsariSection';
import { VirtualWayangMaker } from './components/VirtualWayangMaker';

export default function App() {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          onStartWeaving={() => scrollToSection('studio')}
          onExploreHistory={() => scrollToSection('history')}
        />
        <HistorySection />
        <MaterialCraftSection />
        <VirtualWayangMaker />
        <PentingsariSection />
        <CulturalQuiz />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
