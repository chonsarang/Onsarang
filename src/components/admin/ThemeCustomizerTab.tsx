import { FONT_OPTIONS, THEME_PRESETS } from '../../data/defaultSiteConfig';
import { FontFamilyKey, SiteConfig, ThemeConfig } from '../../types/site';

interface ThemeCustomizerTabProps {
  theme: ThemeConfig;
  onUpdate: (updater: (prev: SiteConfig) => SiteConfig) => void;
  onNotify: (msg: string, type?: 'success' | 'info') => void;
}

export function ThemeCustomizerTab({ theme, onUpdate, onNotify }: ThemeCustomizerTabProps) {
  const applyPreset = (presetId: string) => {
    const preset = THEME_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    onUpdate((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        presetId: preset.id,
        bgColor: preset.bgColor,
        surfaceColor: preset.surfaceColor,
        accentColor: preset.accentColor,
        mutedColor: preset.mutedColor,
      },
    }));
    onNotify(`'${preset.name}' 테마가 적용되었습니다.`);
  };

  const updateColor = (field: 'bgColor' | 'surfaceColor' | 'accentColor' | 'mutedColor', val: string) => {
    onUpdate((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        presetId: 'custom',
        [field]: val,
      },
    }));
  };

  return (
    <div className="space-y-8">
      {/* Theme Presets */}
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-medium text-white">큐레이션 다크 테마 프리셋</h3>
          <p className="mt-1 text-xs text-white/55">클릭 즉시 사이트 전체 색상 시스템에 반영됩니다.</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {THEME_PRESETS.map((preset) => {
            const active = theme.presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`flex flex-col items-start border p-4 text-left transition-colors ${
                  active
                    ? 'border-white bg-white/[0.06]'
                    : 'border-white/15 bg-black/40 hover:border-white/40'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-sm font-medium text-white">{preset.name}</span>
                  <div className="flex items-center gap-1">
                    <span
                      className="h-3.5 w-3.5 border border-white/25"
                      style={{ backgroundColor: preset.bgColor }}
                    />
                    <span
                      className="h-3.5 w-3.5 border border-white/25"
                      style={{ backgroundColor: preset.surfaceColor }}
                    />
                    <span
                      className="h-3.5 w-3.5 border border-white/25"
                      style={{ backgroundColor: preset.accentColor }}
                    />
                  </div>
                </div>
                <p className="mt-2 text-xs text-white/60">{preset.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Color Pickers */}
      <div className="space-y-3 border-t border-white/15 pt-6">
        <h3 className="text-sm font-medium text-white">세부 색상 커스터마이징</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(
            [
              { key: 'bgColor', label: '기본 배경색' },
              { key: 'surfaceColor', label: '카드 · 섹션 배경색' },
              { key: 'accentColor', label: '포인트 · 제목 글자색' },
              { key: 'mutedColor', label: '보조 설명 글자색' },
            ] as const
          ).map((item) => (
            <div key={item.key} className="flex items-center justify-between border border-white/15 bg-black/40 p-3">
              <div>
                <p className="text-xs font-medium text-white/85">{item.label}</p>
                <p className="font-mono text-[11px] uppercase text-white/50">{theme[item.key]}</p>
              </div>
              <input
                type="color"
                aria-label={item.label}
                value={theme[item.key]}
                onChange={(e) => updateColor(item.key, e.target.value)}
                className="h-9 w-14 cursor-pointer border border-white/20 bg-transparent p-0.5"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Korean Typography Selector */}
      <div className="space-y-3 border-t border-white/15 pt-6">
        <h3 className="text-sm font-medium text-white">한글 서체 (Typography)</h3>
        <div className="space-y-2.5">
          {FONT_OPTIONS.map((font) => {
            const active = theme.fontFamily === font.key;
            return (
              <button
                key={font.key}
                type="button"
                onClick={() => {
                  onUpdate((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, fontFamily: font.key as FontFamilyKey },
                  }));
                  onNotify(`'${font.label}' 서체가 적용되었습니다.`);
                }}
                className={`flex w-full flex-col border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-white bg-white/[0.06]'
                    : 'border-white/15 bg-black/40 hover:border-white/40'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-sm font-medium text-white">{font.label}</span>
                  {active && <span className="text-xs text-white/80">사용 중</span>}
                </div>
                <p className="mt-1 text-xs text-white/55">{font.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Size & Spacing Controls */}
      <div className="space-y-5 border-t border-white/15 pt-6">
        <div>
          <label className="mb-2 block text-xs font-medium text-white/80">제목 글자 크기 스케일</label>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'compact', label: '단정하게' },
                { id: 'standard', label: '표준 (권장)' },
                { id: 'editorial', label: '에디토리얼 크게' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onUpdate((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, headingScale: opt.id },
                  }))
                }
                className={`border py-2 text-xs font-medium transition-colors ${
                  theme.headingScale === opt.id
                    ? 'border-white bg-white text-black'
                    : 'border-white/15 bg-black/40 text-white/75 hover:border-white/40'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-white/80">본문 기본 글자 크기</label>
          <div className="grid grid-cols-4 gap-2">
            {([15, 16, 17, 18] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() =>
                  onUpdate((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, bodySize: sz },
                  }))
                }
                className={`border py-2 font-mono text-xs transition-colors ${
                  theme.bodySize === sz
                    ? 'border-white bg-white text-black'
                    : 'border-white/15 bg-black/40 text-white/75 hover:border-white/40'
                }`}
              >
                {sz}px
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-white/80">섹션 상하 여백 (Spacing)</label>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'compact', label: '컴팩트' },
                { id: 'comfortable', label: '여유롭게' },
                { id: 'spacious', label: '넉넉한 여백' },
              ] as const
            ).map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() =>
                  onUpdate((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, sectionSpacing: sp.id },
                  }))
                }
                className={`border py-2 text-xs font-medium transition-colors ${
                  theme.sectionSpacing === sp.id
                    ? 'border-white bg-white text-black'
                    : 'border-white/15 bg-black/40 text-white/75 hover:border-white/40'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
