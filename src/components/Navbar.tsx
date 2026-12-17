import { Menu, Settings2, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  churchName: string;
  onOpenAdmin: () => void;
}

const NAV_LINKS = [
  { href: '#greeting', label: '인사말' },
  { href: '#worship', label: '예배안내' },
  { href: '#channels', label: '온라인 채널' },
];

export function Navbar({ churchName, onOpenAdmin }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-white/12 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
      style={{
        background:
          scrolled || mobileMenuOpen
            ? 'color-mix(in srgb, var(--site-bg) 82%, transparent)'
            : 'linear-gradient(to bottom, color-mix(in srgb, var(--site-bg) 62%, transparent), transparent)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="font-display-site whitespace-nowrap shrink-0 text-base font-medium tracking-tight transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-white sm:text-lg"
          style={{ color: 'var(--site-accent)' }}
        >
          {churchName}
        </a>

        {/* Zone 2: Concise Single-line Navigation Links */}
        <nav aria-label="주요 섹션 이동" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="whitespace-nowrap shrink-0 text-sm tracking-wide text-white/75 transition-colors hover:text-white hover:underline hover:underline-offset-8 focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label="관리자 대시보드 열기"
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-medium tracking-wide text-white/85 transition-colors hover:border-white/50 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
          >
            <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>관리자 모드</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? '모바일 메뉴 닫기' : '모바일 메뉴 열기'}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white/85 transition-colors hover:border-white/40 hover:text-white md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="border-t border-white/12 px-6 py-6 backdrop-blur-lg md:hidden"
          style={{ backgroundColor: 'color-mix(in srgb, var(--site-bg) 96%, transparent)' }}
        >
          <nav aria-label="모바일 내비게이션" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="border-b border-white/10 pb-3 text-base font-medium text-white/85 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <Settings2 className="h-4 w-4" aria-hidden="true" />
              <span>관리자 모드</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
