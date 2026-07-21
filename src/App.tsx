import { useState } from 'react';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import RosterSection from './sections/RosterSection';
import TitlesSection from './sections/TitlesSection';
import type { Lang } from './content';

export default function App() {
  const [lang, setLang] = useState<Lang>('pt');

  return (
    <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <HeroSection lang={lang} onLangChange={setLang} />
      <MarqueeSection />
      <AboutSection lang={lang} />
      <RosterSection lang={lang} />
      <TitlesSection lang={lang} />
    </main>
  );
}
