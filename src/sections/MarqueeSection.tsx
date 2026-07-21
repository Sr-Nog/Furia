import { useEffect, useRef, useState } from 'react';
import { IMG } from '../content';

const ROW1 = IMG.marquee.slice(0, 11);
const ROW2 = IMG.marquee.slice(11);

function Row({
  images,
  offset,
  direction,
}: {
  images: readonly string[];
  offset: number;
  direction: 'left' | 'right';
}) {
  const tripled = [...images, ...images, ...images];
  const x = direction === 'right' ? offset - 200 : -(offset - 200);

  return (
    <div className="flex gap-3" style={{ willChange: 'transform', transform: `translateX(${x}px)` }}>
      {tripled.map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          loading="lazy"
          className="rounded-2xl object-cover shrink-0"
          style={{ width: 420, height: 270 }}
        />
      ))}
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      const value =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(value);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3"
      style={{ overflowX: 'clip' }}
    >
      <Row images={ROW1} offset={offset} direction="right" />
      <Row images={ROW2} offset={offset} direction="left" />
    </section>
  );
}
