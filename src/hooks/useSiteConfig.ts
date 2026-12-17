import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONFIG, FONT_OPTIONS } from '../data/defaultSiteConfig';
import { SiteConfig } from '../types/site';

const STORAGE_KEY = 'hkonsarang_cms_config_v6';

function mergeWithDefaults(parsed: Partial<SiteConfig>): SiteConfig {
  return {
    ...DEFAULT_SITE_CONFIG,
    ...parsed,
    hero: { ...DEFAULT_SITE_CONFIG.hero, ...(parsed.hero ?? {}) },
    greeting: {
      ...DEFAULT_SITE_CONFIG.greeting,
      ...(parsed.greeting ?? {}),
      visions: Array.isArray(parsed.greeting?.visions)
        ? parsed.greeting.visions
        : DEFAULT_SITE_CONFIG.greeting.visions,
    },
    worship: {
      ...DEFAULT_SITE_CONFIG.worship,
      ...(parsed.worship ?? {}),
      items: Array.isArray(parsed.worship?.items)
        ? parsed.worship.items
        : DEFAULT_SITE_CONFIG.worship.items,
    },
    channels: {
      ...DEFAULT_SITE_CONFIG.channels,
      ...(parsed.channels ?? {}),
      channels: Array.isArray(parsed.channels?.channels)
        ? parsed.channels.channels
        : DEFAULT_SITE_CONFIG.channels.channels,
    },
    footer: { ...DEFAULT_SITE_CONFIG.footer, ...(parsed.footer ?? {}) },
    theme: { ...DEFAULT_SITE_CONFIG.theme, ...(parsed.theme ?? {}) },
    seo: { ...DEFAULT_SITE_CONFIG.seo, ...(parsed.seo ?? {}) },
  };
}

function loadInitialConfig(): SiteConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    return mergeWithDefaults(parsed);
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function updateMetaTag(selector: string, attributeName: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function useSiteConfig() {
  const [config, setConfig] = useState<SiteConfig>(loadInitialConfig);
  const [lastSavedAt, setLastSavedAt] = useState<string>(() => new Date().toLocaleTimeString('ko-KR'));

  // Persist to localStorage whenever config updates
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      setLastSavedAt(new Date().toLocaleTimeString('ko-KR'));
    } catch {
      // Ignore quota exceeded silently; state remains active in memory
    }
  }, [config]);

  // Apply live CSS theme variables & typography
  useEffect(() => {
    const root = document.documentElement;
    const { theme } = config;
    const fontOption = FONT_OPTIONS.find((f) => f.key === theme.fontFamily) ?? FONT_OPTIONS[0];

    root.style.setProperty('--site-bg', theme.bgColor);
    root.style.setProperty('--site-surface', theme.surfaceColor);
    root.style.setProperty('--site-accent', theme.accentColor);
    root.style.setProperty('--site-muted', theme.mutedColor);
    root.style.setProperty('--font-display-kr', fontOption.displayStack);
    root.style.setProperty('--font-body-kr', fontOption.bodyStack);
    document.body.style.backgroundColor = theme.bgColor;
    document.body.style.color = theme.accentColor;
    document.body.style.fontSize = `${theme.bodySize}px`;
  }, [config.theme]);

  // Sync SEO meta tags, Open Graph, and Schema.org JSON-LD dynamically
  useEffect(() => {
    const { seo, churchName, channels, footer } = config;
    document.title = seo.title || churchName;

    updateMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    updateMetaTag('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.ogTitle || seo.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.ogDescription || seo.description);
    updateMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', churchName);
    if (seo.ogImage) {
      updateMetaTag('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
    }
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.ogTitle || seo.title);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.ogDescription || seo.description);

    // Schema.org Church Structured Data
    const ldId = 'church-json-ld';
    let scriptEl = document.getElementById(ldId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = ldId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Church',
      name: churchName,
      alternateName: footer.englishName,
      description: seo.description,
      email: footer.email || undefined,
      telephone: footer.contactInfo || undefined,
      address: footer.address || undefined,
      url: window.location.origin + window.location.pathname,
      sameAs: channels.channels.filter((c) => c.visible).map((c) => c.url),
    };
    scriptEl.textContent = JSON.stringify(structuredData);
  }, [config.seo, config.churchName, config.channels, config.footer]);

  const updateConfig = useCallback((updater: (prev: SiteConfig) => SiteConfig) => {
    setConfig((prev) => updater(prev));
  }, []);

  const resetToDefault = useCallback(() => {
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SITE_CONFIG));
    } catch {
      // no-op
    }
  }, []);

  const importConfigJson = useCallback((jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<SiteConfig>;
      if (!parsed || typeof parsed !== 'object' || !parsed.hero || !parsed.worship) {
        return { ok: false, error: '올바른 홍콩온사랑교회 설정 JSON 형식이 아닙니다.' };
      }
      const merged = mergeWithDefaults(parsed);
      setConfig(merged);
      return { ok: true };
    } catch {
      return { ok: false, error: 'JSON 파일을 구문 분석할 수 없습니다. 형식을 확인해 주세요.' };
    }
  }, []);

  const exportConfigJson = useCallback(() => {
    return JSON.stringify(config, null, 2);
  }, [config]);

  return {
    config,
    lastSavedAt,
    updateConfig,
    resetToDefault,
    importConfigJson,
    exportConfigJson,
  };
}
