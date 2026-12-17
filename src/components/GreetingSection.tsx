import { ArrowUpRight, BookOpen, Youtube } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { GreetingConfig, ThemeConfig } from '../types/site';

interface GreetingSectionProps {
  greeting: GreetingConfig;
  theme: ThemeConfig;
}

export function GreetingSection({ greeting, theme }: GreetingSectionProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [greeting.image]);

  const spacingClass =
    theme.sectionSpacing === 'compact'
      ? 'py-20 lg:py-24'
      : theme.sectionSpacing === 'spacious'
      ? 'py-28 lg:py-36'
      : 'py-24 lg:py-32';

  const headingClass =
    theme.headingScale === 'compact'
      ? 'text-2xl sm:text-3xl'
      : theme.headingScale === 'editorial'
      ? 'text-3xl sm:text-5xl'
      : 'text-3xl sm:text-4xl';

  const paragraphs = greeting.bodyText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section
      id="greeting"
      className={`border-t border-white/[0.08] bg-transparent ${spacingClass}`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 border-b border-white/15 pb-8"
        >
          <p
            className="font-editorial-en text-xs tracking-[0.26em] uppercase"
            style={{ color: theme.mutedColor }}
          >
            {greeting.sectionSubtitle}
          </p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className={`font-display-site font-medium tracking-tight text-balance ${headingClass}`}
              style={{ color: theme.accentColor }}
            >
              {greeting.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base" style={{ color: theme.mutedColor }}>
              {greeting.headline}
            </p>
          </div>
        </motion.div>

        {/* Two-Column Editorial Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Greeting Text + Directions YouTube Link */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="max-w-prose space-y-5 leading-[1.9] tracking-[0.01em]">
              {paragraphs.map((paragraph, idx) => {
                const isLast = idx === paragraphs.length - 1;
                return (
                  <p
                    key={idx}
                    className={
                      isLast
                        ? 'font-display-site pt-2 text-lg font-medium sm:text-xl'
                        : 'text-white/90'
                    }
                    style={{
                      color: isLast ? theme.accentColor : undefined,
                    }}
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {greeting.directionsUrl && (
              <div className="mt-8 border-t border-white/15 pt-6">
                <a
                  href={greeting.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-3 border border-white/25 bg-white/[0.03] px-5 py-3 text-sm font-medium transition-colors hover:border-white/60 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
                  style={{ color: theme.accentColor }}
                >
                  <Youtube className="h-4 w-4 shrink-0 text-[#FF2E2E]" aria-hidden="true" />
                  <span>{greeting.directionsLabel || '교회 오시는 길'}</span>
                  <span className="text-xs font-normal" style={{ color: theme.mutedColor }}>
                    YouTube 영상 안내
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-white/65 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              </div>
            )}
          </motion.div>

          {/* Right: Editorial Image + Caption */}
          <motion.figure
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div
              className="relative min-h-[280px] flex-1 overflow-hidden border border-white/15"
              style={{ backgroundColor: theme.surfaceColor }}
            >
              {!imgError && greeting.image ? (
                <img
                  src={greeting.image}
                  alt={greeting.imageCaption || '홍콩온사랑교회 공동체'}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3 p-8 text-center">
                  <BookOpen className="h-8 w-8 text-white/40" aria-hidden="true" />
                  <p className="text-sm text-white/60">{greeting.imageCaption}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
              />
            </div>
          </motion.figure>
        </div>

        {/* 4 Core Vision Values (Worship · Knowing · Sharing · Mission) */}
        <div className="mt-20 grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {greeting.visions.map((vision, idx) => (
            <motion.div
              key={vision.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between p-7 backdrop-blur-sm transition-colors duration-200 hover:bg-white/[0.04]"
              style={{ backgroundColor: 'color-mix(in srgb, var(--site-surface) 80%, transparent)' }}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                  <span
                    className="font-editorial-en text-2xl font-medium tracking-tight"
                    style={{ color: theme.accentColor }}
                  >
                    {vision.english}
                  </span>
                  <span
                    className="font-mono text-xs tabular-nums"
                    style={{ color: theme.mutedColor }}
                  >
                    {vision.index}
                  </span>
                </div>
                <h3
                  className="mt-4 text-sm font-medium"
                  style={{ color: theme.accentColor }}
                >
                  {vision.korean}
                </h3>
                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: theme.mutedColor }}
                >
                  {vision.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
