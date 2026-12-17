import {
  Database,
  FileEdit,
  KeyRound,
  LogOut,
  Maximize2,
  Minimize2,
  Palette,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { SiteConfig } from '../../types/site';
import { ContentEditorTab } from './ContentEditorTab';
import { SeoToolsTab } from './SeoToolsTab';
import { SystemTab } from './SystemTab';
import { ThemeCustomizerTab } from './ThemeCustomizerTab';

interface AdminDrawerProps {
  open: boolean;
  onClose: () => void;
  config: SiteConfig;
  lastSavedAt: string;
  onUpdate: (updater: (prev: SiteConfig) => SiteConfig) => void;
  onResetDefault: () => void;
  onImportJson: (jsonText: string) => { ok: boolean; error?: string };
  onExportJson: () => string;
  onNotify: (msg: string, type?: 'success' | 'info') => void;
}

type AdminTab = 'content' | 'theme' | 'seo' | 'system';

const AUTH_SESSION_KEY = 'hkonsarang_admin_authed';

export function AdminDrawer({
  open,
  onClose,
  config,
  lastSavedAt,
  onUpdate,
  onResetDefault,
  onImportJson,
  onExportJson,
  onNotify,
}: AdminDrawerProps) {
  const [authed, setAuthed] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('content');
  const [wideMode, setWideMode] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const completeLogin = () => {
    setAuthed(true);
    setAuthError('');
    setPassword('');
    try {
      window.sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
    } catch {
      // ignore
    }
    onNotify('관리자 모드에 로그인되었습니다.');
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.trim() === 'admin1234') {
      completeLogin();
    } else {
      setAuthError('비밀번호가 일치하지 않습니다. (기본 비밀번호: admin1234)');
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
    onNotify('관리자 모드에서 로그아웃되었습니다.', 'info');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="홍콩온사랑교회 관리자 대시보드"
    >
      {/* Subtle Backdrop (allows seeing live updates behind the drawer!) */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity"
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        className={`relative z-10 flex h-full w-full flex-col border-l border-white/15 bg-[#090909] text-white shadow-2xl transition-all duration-200 ${
          wideMode ? 'max-w-4xl' : 'max-w-xl'
        }`}
      >
        {/* Top Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
          <div>
            <p className="font-editorial-en text-[11px] tracking-[0.22em] uppercase text-white/50">
              ADMIN CMS · LIVE EDITOR
            </p>
            <h2 className="font-display-site mt-0.5 text-base font-medium text-white">
              {config.churchName} 관리자 대시보드
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {authed && (
              <>
                <button
                  type="button"
                  onClick={() => setWideMode((prev) => !prev)}
                  aria-label={wideMode ? '표준 크기로 보기' : '넓게 보기'}
                  title={wideMode ? '표준 크기로 보기' : '넓게 보기'}
                  className="hidden h-9 w-9 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-white/40 hover:text-white sm:inline-flex"
                >
                  {wideMode ? (
                    <Minimize2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="로그아웃"
                  title="로그아웃"
                  className="inline-flex h-9 items-center gap-1.5 border border-white/15 px-3 text-xs text-white/70 transition-colors hover:border-white/40 hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">로그아웃</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="관리자 패널 닫기"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-white/75 transition-colors hover:border-white/50 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Auth Gate or CMS Workspace */}
        {!authed ? (
          <div className="flex flex-1 flex-col justify-center px-8 py-12">
            <div className="mx-auto w-full max-w-sm space-y-6 border border-white/15 bg-black/60 p-7">
              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center border border-white/20 text-white">
                  <KeyRound className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display-site pt-2 text-xl font-medium text-white">
                  관리자 인증
                </h3>
                <p className="text-xs leading-relaxed text-white/60">
                  홈페이지의 인사말, 예배시간표, 채널 링크, 디자인 테마 및 SEO 설정을 실시간으로 수정할 수 있습니다.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label htmlFor="admin-password" className="mb-1.5 block text-xs text-white/75">
                    관리자 비밀번호
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="기본 비밀번호: admin1234"
                    className="w-full border border-white/20 bg-neutral-950 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                  />
                  {authError && <p className="mt-2 text-xs text-red-400">{authError}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full bg-white py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
                >
                  로그인
                </button>
              </form>

              <div className="border-t border-white/15 pt-5">
                <button
                  type="button"
                  onClick={completeLogin}
                  className="inline-flex w-full items-center justify-center gap-2 border border-white/25 bg-white/5 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/55 hover:bg-white/10"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>원클릭 체험 로그인 (비밀번호 자동 입력)</span>
                </button>
                <p className="mt-2.5 text-center text-[11px] text-white/45">
                  안내: 초기 비밀번호는 <span className="font-mono text-white/75">admin1234</span> 입니다.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div
              role="tablist"
              aria-label="관리자 메뉴"
              className="grid grid-cols-4 border-b border-white/15 bg-black/60"
            >
              {(
                [
                  { id: 'content', label: '콘텐츠 관리', Icon: FileEdit },
                  { id: 'theme', label: '디자인 · 테마', Icon: Palette },
                  { id: 'seo', label: 'SEO 도구', Icon: Search },
                  { id: 'system', label: '시스템 · 백업', Icon: Database },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveTab(id)}
                    className={`flex items-center justify-center gap-1.5 border-b-2 px-2 py-3.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-white bg-white/[0.04] text-white'
                        : 'border-transparent text-white/55 hover:text-white/85'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Scrollable Editor Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {activeTab === 'content' && (
                <ContentEditorTab config={config} onUpdate={onUpdate} onNotify={onNotify} />
              )}
              {activeTab === 'theme' && (
                <ThemeCustomizerTab theme={config.theme} onUpdate={onUpdate} onNotify={onNotify} />
              )}
              {activeTab === 'seo' && (
                <SeoToolsTab
                  seo={config.seo}
                  churchName={config.churchName}
                  onUpdate={onUpdate}
                  onNotify={onNotify}
                />
              )}
              {activeTab === 'system' && (
                <SystemTab
                  lastSavedAt={lastSavedAt}
                  onExportJson={onExportJson}
                  onImportJson={onImportJson}
                  onResetDefault={onResetDefault}
                  onNotify={onNotify}
                />
              )}
            </div>

            {/* Bottom Live Preview Notice */}
            <div className="flex items-center justify-between border-t border-white/15 bg-black px-6 py-3 text-[11px] text-white/55">
              <span>수정 내용은 화면과 LocalStorage에 실시간 저장됩니다.</span>
              <button
                type="button"
                onClick={onClose}
                className="font-medium text-white underline underline-offset-4 hover:opacity-80"
              >
                웹사이트 보기
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
