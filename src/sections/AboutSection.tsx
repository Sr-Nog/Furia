import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import { IMG, content, type Lang } from '../content';

export default function AboutSection({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <section
      id="sobre"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20"
    >
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] opacity-80"
      >
        <img src={IMG.logo} alt="" className="w-full h-auto rounded-2xl" />
      </FadeIn>
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] opacity-60"
      >
        <img src={IMG.fallen} alt="" className="w-full h-auto rounded-2xl object-cover" />
      </FadeIn>
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] opacity-80"
      >
        <img src={IMG.posterChengdu} alt="" className="w-full h-auto rounded-2xl object-cover" />
      </FadeIn>
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] opacity-60"
      >
        <img src={IMG.team} alt="" className="w-full h-auto rounded-2xl object-cover" />
      </FadeIn>

      <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24 relative z-10">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              {t.about.heading}
            </h2>
          </FadeIn>

          <AnimatedText
            text={t.about.text}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>
      </div>
    </section>
  );
}
