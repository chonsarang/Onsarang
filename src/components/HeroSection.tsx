import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroConfig, ThemeConfig } from '../types/site';

interface HeroSectionProps {
  hero: HeroConfig;
  theme: ThemeConfig;
}

export function HeroSection({ hero, theme }: HeroSectionProps) {
  const titleSizeClass =
    theme.headingScale === 'compact'
      ? 'text-4xl sm:text-5xl lg:text-6xl'
      : theme.headingScale === 'editorial'
      ? 'text-5xl sm:text-6xl lg:text-7xl'
      : 'text-4xl sm:text-6xl lg:text-[4.25rem]';

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[90vh] lg:min-h-[96vh] w-full items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Subtle bottom fade cue into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36"
        style={{
          background: 'linear-gradient(to top, color-mix(in srgb, var(--site-bg) 65%, transparent), transparent)',
        }}
      />

      {/* Main Content (positioned slightly upward so the illuminated Hong Kong skyline breathes clearly below) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-14 pb-28 text-center sm:pb-36 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-editorial-en mb-5 text-xs tracking-[0.26em] uppercase sm:text-sm"
          style={{ color: theme.mutedColor }}
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`font-display-site max-w-4xl font-medium tracking-tight text-balance leading-[1.15] ${titleSizeClass}`}
          style={{ color: theme.accentColor }}
        >
          {hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="font-editorial-en mt-6 text-base italic tracking-wider sm:text-xl"
          style={{ color: theme.accentColor, opacity: 0.9 }}
        >
          {hero.visionLine}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-xl text-sm leading-relaxed sm:text-base"
          style={{ color: theme.mutedColor }}
        >
          {hero.subtitle}
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollTo('#worship')}
            className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap px-7 py-3 text-sm font-medium tracking-wide transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{
              backgroundColor: theme.accentColor,
              color: theme.bgColor,
            }}
          >
            <span>{hero.primaryCtaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('#greeting')}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap border border-white/30 px-7 py-3 text-sm font-medium tracking-wide text-white backdrop-blur-md transition-colors hover:border-white/65 hover:bg-white/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ backgroundColor: 'color-mix(in srgb, var(--site-bg) 48%, transparent)' }}
          >
            <span>{hero.secondaryCtaLabel}</span>
          </button>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo('#greeting')}
        aria-label="인사말 섹션으로 스크롤"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 p-2 text-white/50 transition-colors hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
      >
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </button>
    </section>
  );
}
