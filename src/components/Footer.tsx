import { ArrowUpRight, Settings2 } from 'lucide-react';
import { FooterConfig, SocialChannel, ThemeConfig } from '../types/site';

interface FooterProps {
  footer: FooterConfig;
  channels: SocialChannel[];
  theme: ThemeConfig;
  onOpenAdmin: () => void;
}

export function Footer({ footer, channels, theme, onOpenAdmin }: FooterProps) {
  const visibleChannels = channels.filter((c) => c.visible);

  return (
    <footer
      className="relative z-10 border-t border-white/10 py-16 backdrop-blur-sm lg:py-20"
      style={{ backgroundColor: 'color-mix(in srgb, var(--site-bg) 90%, transparent)' }}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-3 bg-white px-3.5 py-1.5">
              <img
                src="/assets/aistudio/___01_ec630912.JPG"
                alt="온사랑교회 한글 로고 since 1991"
                className="h-7 w-auto object-contain"
              />
              <span className="h-4 w-px bg-black/15" aria-hidden="true" />
              <img
                src="/assets/aistudio/___02_b5384d63.JPG"
                alt="ONSARANG CHURCH 영문 로고"
                className="h-6 w-auto object-contain"
              />
            </div>

            <h2
              className="font-display-site text-xl font-medium tracking-tight"
              style={{ color: theme.accentColor }}
            >
              {footer.churchName}
            </h2>
            <p
              className="font-editorial-en mt-1.5 text-xs tracking-[0.14em]"
              style={{ color: theme.mutedColor }}
            >
              {footer.englishName}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed" style={{ color: theme.mutedColor }}>
              하나님을 사랑하고 이웃을 사랑하며, 교회의 문턱을 넘어 일상과 열방으로 뻗어가는 복음 중심의 선교적 공동체입니다.
            </p>
          </div>

          {/* Info Column */}
          <div className="space-y-4 text-sm lg:col-span-4" style={{ color: theme.mutedColor }}>
            <div>
              <p className="text-xs font-medium tracking-wider text-white/50">교회 주소</p>
              <p className="mt-1 leading-relaxed text-white/85">{footer.address}</p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-wider text-white/50">교회 전화</p>
              <p className="mt-1 font-body-site text-sm tabular-nums text-white/85">{footer.contactInfo}</p>
            </div>
            {footer.email && (
              <div>
                <p className="text-xs font-medium tracking-wider text-white/50">공식 이메일</p>
                <a
                  href={`mailto:${footer.email}`}
                  className="mt-1 inline-block text-sm text-white/85 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                >
                  {footer.email}
                </a>
              </div>
            )}
          </div>

          {/* Channels & Admin Column */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-3 lg:items-end">
            <div className="flex flex-wrap gap-4 lg:justify-end">
              {visibleChannels.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-white/75 transition-colors hover:text-white"
                >
                  <span>{ch.name.split(' (')[0]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex w-fit items-center gap-2 border border-white/20 px-4 py-2 text-xs font-medium text-white/75 transition-colors hover:border-white/50 hover:text-white"
            >
              <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>관리자 대시보드</span>
            </button>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-8 flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between" style={{ color: theme.mutedColor }}>
          <p>{footer.copyright}</p>
          <p className="font-editorial-en tracking-wider">Worship · Knowing · Sharing · Mission</p>
        </div>
      </div>
    </footer>
  );
}
