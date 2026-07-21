import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import LanguageToggle from '../components/LanguageToggle';
import { IMG, content, type Lang } from '../content';

type HeroSectionProps = {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
};

export default function HeroSection({ lang, onLangChange }: HeroSectionProps) {
  const t = content[lang];

  return (
    <section
      className="relative h-screen flex flex-col overflow-hidden"
      style={{ overflowX: 'clip' }}
    >
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <Magnet
          padding={9999}
          strength={7}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          className="w-full h-full"
        >
          <img
            src={IMG.heroPortrait}
            alt="FURIA CS — O Legado"
            className="w-full h-full object-cover object-center scale-125 select-none"
            draggable={false}
          />
        </Magnet>
      </div>

      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(12,12,12,0.7) 0%, rgba(12,12,12,0.28) 22%, rgba(12,12,12,0.28) 45%, rgba(12,12,12,0.72) 72%, rgba(12,12,12,0.92) 100%)',
        }}
      />

      <FadeIn
        as="nav"
        delay={0}
        y={-20}
        className="relative z-10 flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
      >
        {t.nav.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
          >
            {item}
          </a>
        ))}
        <LanguageToggle lang={lang} onChange={onLangChange} />
      </FadeIn>

      <div className="relative z-10 flex-1 flex flex-col justify-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <div className="overflow-hidden">
          <FadeIn as="h1" delay={0.15} y={40}>
            <span className="hero-heading block font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[11.5vw] sm:text-[12.5vw] md:text-[13vw] lg:text-[14vw]">
              {t.hero.headingTop} {t.hero.headingName}
            </span>
          </FadeIn>
        </div>

        <div className="flex justify-between items-end mt-4 sm:mt-5">
          <FadeIn
            as="p"
            delay={0.35}
            y={20}
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {t.hero.tagline}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
