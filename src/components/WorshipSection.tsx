import { Calendar, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ThemeConfig, WorshipConfig, WorshipItem } from '../types/site';

interface WorshipSectionProps {
  worship: WorshipConfig;
  theme: ThemeConfig;
}

type FilterMode = 'all' | 'sunday' | 'weekday';

export function WorshipSection({ worship, theme }: WorshipSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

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

  const sundayItems = worship.items.filter((item) => item.category === 'sunday');
  const weekdayItems = worship.items.filter((item) => item.category === 'weekday');

  const renderGroup = (title: string, englishTag: string, items: WorshipItem[]) => {
    if (items.length === 0) return null;
    return (
      <div
        className="flex h-full flex-col border border-white/14 p-6 backdrop-blur-[6px] sm:p-8"
        style={{ backgroundColor: 'color-mix(in srgb, var(--site-bg) 66%, transparent)' }}
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-white/20 pb-4">
          <h3
            className="font-display-site text-[19px] font-medium tracking-tight"
            style={{ color: theme.accentColor }}
          >
            {title}
          </h3>
          <span
            className="font-editorial-en text-xs tracking-[0.2em] uppercase"
            style={{ color: theme.mutedColor }}
          >
            {englishTag}
          </span>
        </div>

        <div className="divide-y divide-white/10">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-2 py-5 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-2"
            >
              <div className="min-w-0 space-y-1">
                <p
                  className="font-body-site text-[16px] font-medium leading-snug tracking-[-0.01em]"
                  style={{ color: theme.accentColor }}
                >
                  {item.name}
                </p>
                {item.note && (
                  <p
                    className="font-body-site text-[13px] font-normal leading-relaxed"
                    style={{ color: theme.mutedColor }}
                  >
                    {item.note}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 sm:justify-end sm:text-right">
                <Clock className="h-3.5 w-3.5 opacity-55 sm:hidden" aria-hidden="true" />
                <span
                  className="font-body-site text-[15px] font-medium leading-snug tracking-[0.01em] tabular-nums sm:whitespace-nowrap"
                  style={{ color: theme.accentColor }}
                >
                  {item.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      id="worship"
      className={`border-t border-white/[0.08] bg-transparent ${spacingClass}`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p
              className="font-editorial-en text-xs tracking-[0.26em] uppercase"
              style={{ color: theme.mutedColor }}
            >
              {worship.sectionSubtitle}
            </p>
            <h2
              className={`font-display-site mt-3 font-medium tracking-tight text-balance ${headingClass}`}
              style={{ color: theme.accentColor }}
            >
              {worship.sectionTitle}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: theme.mutedColor }}>
              {worship.sectionDescription}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="예배 구분 필터"
            className="inline-flex w-fit items-center gap-1 border border-white/18 p-1 backdrop-blur-md"
            style={{ backgroundColor: 'color-mix(in srgb, var(--site-bg) 62%, transparent)' }}
          >
            {(
              [
                { id: 'all', label: '전체 예배' },
                { id: 'sunday', label: '주일예배' },
                { id: 'weekday', label: '주중모임' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`whitespace-nowrap px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    active ? 'bg-[#F7F7F5] text-[#141619]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Worship Schedule Lists (Identical typography & sizing across both tables) */}
        <div
          className={`grid grid-cols-1 items-stretch gap-8 ${
            filter === 'all' ? 'lg:grid-cols-2 lg:gap-16' : 'lg:grid-cols-1 max-w-3xl'
          }`}
        >
          {(filter === 'all' || filter === 'sunday') &&
            renderGroup('주일예배', 'SUNDAY WORSHIP', sundayItems)}

          {(filter === 'all' || filter === 'weekday') &&
            renderGroup('주중모임', 'WEEKDAY GATHERINGS', weekdayItems)}
        </div>

        {/* Special Monthly Notice */}
        {worship.specialNotice && worship.specialNotice.trim().length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex items-center gap-3.5 border border-white/18 px-6 py-4 backdrop-blur-[6px]"
            style={{ backgroundColor: 'color-mix(in srgb, var(--site-bg) 72%, transparent)' }}
          >
            <Calendar className="h-4 w-4 shrink-0 text-white/75" aria-hidden="true" />
            <p
              className="font-body-site text-[14px] font-medium leading-relaxed sm:text-[15px]"
              style={{ color: theme.accentColor }}
            >
              {worship.specialNotice}
            </p>
          </motion.div>
        )}

        {worship.items.length === 0 && (
          <div
            className="border border-white/15 p-12 text-center text-sm backdrop-blur-sm"
            style={{
              color: theme.mutedColor,
              backgroundColor: 'color-mix(in srgb, var(--site-bg) 55%, transparent)',
            }}
          >
            등록된 예배 시간 정보가 없습니다. 관리자 모드에서 예배 일정을 추가해 주세요.
          </div>
        )}
      </div>
    </section>
  );
}
