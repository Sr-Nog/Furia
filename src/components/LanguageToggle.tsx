import type { Lang } from '../content';

type LanguageToggleProps = {
  lang: Lang;
  onChange: (lang: Lang) => void;
};

export default function LanguageToggle({ lang, onChange }: LanguageToggleProps) {
  return (
    <div className="inline-flex items-center rounded-full border border-[#D7E2EA]/30 p-0.5 text-[10px] sm:text-xs font-medium uppercase tracking-wider">
      {(['pt', 'en'] as const).map((code) => (
        <button
          key={code}
          onClick={() => onChange(code)}
          className={`rounded-full px-2.5 py-1 transition-colors duration-200 ${
            lang === code
              ? 'bg-[#D7E2EA] text-[#0C0C0C]'
              : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
          }`}
          aria-pressed={lang === code}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
