import { useCallback, useRef, useState } from 'react';
import { AdminDrawer } from './components/admin/AdminDrawer';
import { ChannelsSection } from './components/ChannelsSection';
import { Footer } from './components/Footer';
import { GreetingSection } from './components/GreetingSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScrollBackdrop } from './components/ScrollBackdrop';
import { Toast, ToastMessage } from './components/Toast';
import { WorshipSection } from './components/WorshipSection';
import { useSiteConfig } from './hooks/useSiteConfig';

export default function App() {
  const {
    config,
    lastSavedAt,
    updateConfig,
    resetToDefault,
    importConfigJson,
    exportConfigJson,
  } = useSiteConfig();

  const [adminOpen, setAdminOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const heroRef = useRef<HTMLDivElement | null>(null);
  const greetingRef = useRef<HTMLDivElement | null>(null);
  const worshipRef = useRef<HTMLDivElement | null>(null);
  const channelsRef = useRef<HTMLDivElement | null>(null);

  const handleNotify = useCallback((message: string, type: 'success' | 'info' = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, type });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  return (
    <div
      className="font-body-site relative min-h-screen w-full antialiased"
      style={{
        backgroundColor: config.theme.bgColor,
        color: config.theme.accentColor,
      }}
    >
      <ScrollBackdrop
        heroRef={heroRef}
        greetingRef={greetingRef}
        worshipRef={worshipRef}
        channelsRef={channelsRef}
        heroImage={config.hero.backgroundImage}
        worshipImage={config.worship.backgroundImage}
        theme={config.theme}
      />

      <Navbar churchName={config.churchName} onOpenAdmin={() => setAdminOpen(true)} />

      <main className="relative z-10">
        <div ref={heroRef}>
          <HeroSection hero={config.hero} theme={config.theme} />
        </div>
        <div ref={greetingRef}>
          <GreetingSection greeting={config.greeting} theme={config.theme} />
        </div>
        <div ref={worshipRef}>
          <WorshipSection worship={config.worship} theme={config.theme} />
        </div>
        <div ref={channelsRef}>
          <ChannelsSection
            channelsConfig={config.channels}
            theme={config.theme}
            onNotify={handleNotify}
          />
        </div>
      </main>

      <Footer
        footer={config.footer}
        channels={config.channels.channels}
        theme={config.theme}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <AdminDrawer
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        config={config}
        lastSavedAt={lastSavedAt}
        onUpdate={updateConfig}
        onResetDefault={resetToDefault}
        onImportJson={importConfigJson}
        onExportJson={exportConfigJson}
        onNotify={handleNotify}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
