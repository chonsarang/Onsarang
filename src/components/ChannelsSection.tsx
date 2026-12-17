import { ArrowUpRight, Copy, Globe, Instagram, Play, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ChannelIconType, ChannelsConfig, ThemeConfig } from '../types/site';

interface ChannelsSectionProps {
  channelsConfig: ChannelsConfig;
  theme: ThemeConfig;
  onNotify: (message: string, type?: 'success' | 'info') => void;
}

function getChannelBadgeStyle(icon: ChannelIconType): string {
  switch (icon) {
    case 'youtube':
      return 'border-[#FF2A2A]/30 bg-[#FF2A2A]/10 group-hover:border-[#FF2A2A]/55 group-hover:bg-[#FF2A2A]/15';
    case 'kakao':
      return 'border-[#FEE500]/30 bg-[#FEE500]/10 group-hover:border-[#FEE500]/55 group-hover:bg-[#FEE500]/15';
    case 'facebook':
      return 'border-[#1877F2]/35 bg-[#1877F2]/12 group-hover:border-[#1877F2]/60 group-hover:bg-[#1877F2]/18';
    case 'instagram':
      return 'border-[#E1306C]/30 bg-[#E1306C]/10 group-hover:border-[#E1306C]/55 group-hover:bg-[#E1306C]/15';
    default:
      return 'border-white/20 bg-white/5 group-hover:border-white/40 group-hover:bg-white/10';
  }
}

function renderChannelIcon(icon: ChannelIconType, sizeClass = 'h-5 w-5') {
  switch (icon) {
    case 'youtube':
      return (
        <svg className={sizeClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43Z"
            fill="#FF1F1F"
          />
          <path d="m9.75 15.02 5.75-3.27-5.75-3.27v6.54Z" fill="#FFFFFF" />
        </svg>
      );
    case 'kakao':
      return (
        <svg className={sizeClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3.5C6.75 3.5 2.5 6.86 2.5 11c0 2.64 1.72 4.96 4.32 6.3l-.96 3.54a.42.42 0 0 0 .64.46l4.18-2.78c.43.05.87.08 1.32.08 5.25 0 9.5-3.36 9.5-7.6S17.25 3.5 12 3.5Z"
            fill="#FEE500"
          />
        </svg>
      );
    case 'facebook':
      return (
        <svg className={sizeClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M14.5 21v-8.2h2.75l.42-3.2H14.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26V9.6H8.35v3.2h2.8V21h3.35Z"
            fill="#2D88FF"
          />
        </svg>
      );
    case 'instagram':
      return <Instagram className={`${sizeClass} text-[#E4407A]`} aria-hidden="true" />;
    default:
      return <Globe className={`${sizeClass} text-white/90`} aria-hidden="true" />;
  }
}

export function ChannelsSection({ channelsConfig, theme, onNotify }: ChannelsSectionProps) {
  const [thumbError, setThumbError] = useState(false);

  useEffect(() => {
    setThumbError(false);
  }, [channelsConfig.featuredThumbnail]);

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

  const visibleChannels = channelsConfig.channels.filter((ch) => ch.visible);

  const handleCopyUrl = async (url: string, label: string) => {
    try {
      await navigator.clipboard.writeText(url);
      onNotify(`${label} 링크가 클립보드에 복사되었습니다.`);
    } catch {
      onNotify('링크를 복사할 수 없습니다. 직접 주소를 이용해 주세요.', 'info');
    }
  };

  return (
    <section
      id="channels"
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
            {channelsConfig.sectionSubtitle}
          </p>
          <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <h2
              className={`font-display-site font-medium tracking-tight text-balance ${headingClass}`}
              style={{ color: theme.accentColor }}
            >
              {channelsConfig.sectionTitle}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: theme.mutedColor }}>
              {channelsConfig.sectionDescription}
            </p>
          </div>
        </motion.div>

        {/* Featured YouTube Sermon & Live Worship Preview Widget */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 grid grid-cols-1 items-stretch border border-white/14 backdrop-blur-sm lg:grid-cols-12"
          style={{ backgroundColor: 'color-mix(in srgb, var(--site-surface) 80%, transparent)' }}
        >
          <div className="relative min-h-[240px] overflow-hidden border-b border-white/15 lg:col-span-7 lg:min-h-[340px] lg:border-r lg:border-b-0">
            {!thumbError && channelsConfig.featuredThumbnail ? (
              <img
                src={channelsConfig.featuredThumbnail}
                alt={channelsConfig.featuredTitle}
                referrerPolicy="no-referrer"
                onError={() => setThumbError(true)}
                className="h-full w-full object-cover object-[50%_62%] transition-transform duration-500 hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-3 bg-neutral-950 p-8">
                {renderChannelIcon('youtube', 'h-10 w-10')}
                <span className="text-xs tracking-widest uppercase text-white/50">YouTube Channel</span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
            />
            <a
              href={channelsConfig.featuredUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="유튜브 공식 채널에서 예배 영상 시청하기"
              className="group absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="flex h-16 w-16 items-center justify-center border border-white/40 bg-black/60 text-white backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:border-[#FF2A2A] group-hover:bg-[#E62117] group-hover:text-white">
                <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden="true" />
              </span>
            </a>
          </div>

          <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-10">
            <div>
              <div className="flex items-center gap-2">
                {renderChannelIcon('youtube', 'h-4 w-4 shrink-0')}
                <p
                  className="font-editorial-en text-xs tracking-[0.22em] uppercase"
                  style={{ color: theme.mutedColor }}
                >
                  {channelsConfig.featuredSubtitle}
                </p>
              </div>
              <h3
                className="font-display-site mt-3 text-2xl font-medium leading-snug"
                style={{ color: theme.accentColor }}
              >
                {channelsConfig.featuredTitle}
              </h3>
              <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: theme.mutedColor }}>
                {channelsConfig.featuredDescription}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={channelsConfig.featuredUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: theme.accentColor,
                  color: theme.bgColor,
                }}
              >
                <span>유튜브 채널 바로가기</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => handleCopyUrl(channelsConfig.featuredUrl, '유튜브 채널')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap border border-white/20 px-4 py-2.5 text-sm text-white/80 transition-colors hover:border-white/50 hover:text-white"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>링크 공유</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Channel Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleChannels.map((channel, idx) => (
            <motion.div
              key={channel.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between border border-white/14 p-7 backdrop-blur-sm transition-colors duration-200 hover:border-white/30"
              style={{ backgroundColor: 'color-mix(in srgb, var(--site-surface) 80%, transparent)' }}
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div
                    className={`flex h-11 w-11 items-center justify-center border transition-colors duration-200 ${getChannelBadgeStyle(
                      channel.icon
                    )}`}
                  >
                    {renderChannelIcon(channel.icon)}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(channel.url, channel.name)}
                    aria-label={`${channel.name} 링크 복사`}
                    className="inline-flex h-9 w-9 items-center justify-center border border-transparent text-white/50 transition-colors hover:border-white/20 hover:text-white"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p
                  className="font-editorial-en mt-5 text-xs tracking-[0.18em] uppercase"
                  style={{ color: theme.mutedColor }}
                >
                  {channel.englishName}
                </p>
                <h3
                  className="font-display-site mt-1.5 text-lg font-medium"
                  style={{ color: theme.accentColor }}
                >
                  {channel.name}
                </h3>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: theme.mutedColor }}
                >
                  {channel.description}
                </p>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
                >
                  <span>채널 열기</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
