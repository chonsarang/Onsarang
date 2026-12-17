import { AlertCircle, CheckCircle2, Globe } from 'lucide-react';
import { HERO_DEFAULT_IMAGE } from '../../data/defaultSiteConfig';
import { SeoConfig, SiteConfig } from '../../types/site';
import { ImageUploadField } from './ImageUploadField';

interface SeoToolsTabProps {
  seo: SeoConfig;
  churchName: string;
  onUpdate: (updater: (prev: SiteConfig) => SiteConfig) => void;
  onNotify: (msg: string, type?: 'success' | 'info') => void;
}

export function SeoToolsTab({ seo, churchName, onUpdate, onNotify }: SeoToolsTabProps) {
  const titleLen = seo.title.trim().length;
  const descLen = seo.description.trim().length;
  const keywordCount = seo.keywords
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean).length;

  const checks = [
    {
      id: 'title-len',
      label: `페이지 제목 길이 적정성 (현재 ${titleLen}자 · 권장 15~60자)`,
      passed: titleLen >= 15 && titleLen <= 60,
    },
    {
      id: 'desc-len',
      label: `메타 설명 길이 적정성 (현재 ${descLen}자 · 권장 50~160자)`,
      passed: descLen >= 50 && descLen <= 160,
    },
    {
      id: 'brand-in-title',
      label: `제목 내 교회명('${churchName}') 포함 여부`,
      passed: seo.title.includes(churchName),
    },
    {
      id: 'keywords',
      label: `검색 키워드 3개 이상 등록 (현재 ${keywordCount}개)`,
      passed: keywordCount >= 3,
    },
    {
      id: 'og-image',
      label: 'Open Graph 공유 대표 이미지 설정 여부',
      passed: Boolean(seo.ogImage && seo.ogImage.trim().length > 0),
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;

  return (
    <div className="space-y-8">
      {/* Live SEO Inputs */}
      <div className="space-y-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs text-white/75">페이지 타이틀 (&lt;title&gt;)</label>
            <span className="font-mono text-[11px] tabular-nums text-white/50">{titleLen} / 60자</span>
          </div>
          <input
            type="text"
            value={seo.title}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                seo: { ...prev.seo, title: e.target.value },
              }))
            }
            className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs text-white/75">메타 설명 (meta description)</label>
            <span className="font-mono text-[11px] tabular-nums text-white/50">{descLen} / 160자</span>
          </div>
          <textarea
            rows={3}
            value={seo.description}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                seo: { ...prev.seo, description: e.target.value },
              }))
            }
            className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-white/75">
            검색 키워드 (쉼표로 구분)
          </label>
          <input
            type="text"
            value={seo.keywords}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                seo: { ...prev.seo, keywords: e.target.value },
              }))
            }
            className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
          />
        </div>
      </div>

      {/* Open Graph Settings */}
      <div className="space-y-4 border-t border-white/15 pt-6">
        <h3 className="text-sm font-medium text-white">소셜 공유 (Open Graph) 설정</h3>
        <div>
          <label className="mb-1.5 block text-xs text-white/75">공유 제목 (og:title)</label>
          <input
            type="text"
            value={seo.ogTitle}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                seo: { ...prev.seo, ogTitle: e.target.value },
              }))
            }
            className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-white/75">공유 설명 (og:description)</label>
          <textarea
            rows={2}
            value={seo.ogDescription}
            onChange={(e) =>
              onUpdate((prev) => ({
                ...prev,
                seo: { ...prev.seo, ogDescription: e.target.value },
              }))
            }
            className="w-full border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
          />
        </div>

        <ImageUploadField
          label="Open Graph 공유 이미지"
          value={seo.ogImage}
          defaultValue={HERO_DEFAULT_IMAGE}
          onChange={(val) =>
            onUpdate((prev) => ({
              ...prev,
              seo: { ...prev.seo, ogImage: val },
            }))
          }
          onNotify={onNotify}
        />
      </div>

      {/* Google SERP Preview */}
      <div className="space-y-3 border-t border-white/15 pt-6">
        <h3 className="text-sm font-medium text-white">구글 검색 결과 미리보기 (SERP)</h3>
        <div className="border border-white/15 bg-[#121212] p-5">
          <div className="flex items-center gap-2 text-xs text-white/60">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="truncate">{window.location.origin}</span>
          </div>
          <p className="mt-1.5 truncate text-lg font-medium text-[#8ab4f8]">
            {seo.title || churchName}
          </p>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/70">
            {seo.description || '설명을 입력하면 검색 결과에 표시되는 문구를 미리 확인할 수 있습니다.'}
          </p>
        </div>
      </div>

      {/* Open Graph Social Card Preview */}
      <div className="space-y-3 border-t border-white/15 pt-6">
        <h3 className="text-sm font-medium text-white">메신저 · SNS 공유 카드 미리보기</h3>
        <div className="overflow-hidden border border-white/15 bg-[#121212]">
          {seo.ogImage && (
            <div className="h-40 w-full overflow-hidden border-b border-white/10 bg-black">
              <img
                src={seo.ogImage}
                alt="OG 미리보기"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="p-4">
            <p className="text-[11px] uppercase tracking-wider text-white/45">
              {window.location.host}
            </p>
            <p className="mt-1 text-sm font-medium text-white">{seo.ogTitle || seo.title}</p>
            <p className="mt-1 line-clamp-2 text-xs text-white/65">
              {seo.ogDescription || seo.description}
            </p>
          </div>
        </div>
      </div>

      {/* Dynamic SEO Checklist */}
      <div className="space-y-3 border-t border-white/15 pt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-white">SEO 진단 체크리스트</h3>
          <span className="font-mono text-xs tabular-nums text-white/80">
            {passedCount} / {checks.length} 항목 충족
          </span>
        </div>

        <ul className="space-y-2 border border-white/15 bg-black/40 p-4">
          {checks.map((item) => (
            <li key={item.id} className="flex items-start gap-2.5 text-xs">
              {item.passed ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              )}
              <span className={item.passed ? 'text-white/85' : 'text-amber-300'}>
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
