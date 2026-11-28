import { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { ValueProposition } from './components/sections/ValueProposition';
import { AboutSection } from './components/sections/AboutSection';
import { FeaturesGrid } from './components/sections/FeaturesGrid';
import { AIAnalysisSection } from './components/sections/AIAnalysisSection';
import { HowItWorks } from './components/sections/HowItWorks';
import { AppShowcase } from './components/sections/AppShowcase';
import { BenefitsSection } from './components/sections/BenefitsSection';
import { FAQAccordion } from './components/sections/FAQAccordion';
import { DownloadCTA } from './components/sections/DownloadCTA';
import { DownloadModal } from './components/common/DownloadModal';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsConditions } from './pages/TermsConditions';
import { Support } from './pages/Support';

export function App() {
  const [activeRoute, setActiveRoute] = useState<'home' | 'privacy' | 'terms' | 'support' | 'app-ads'>('home');
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

  // Sync route with window pathname or hash
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.replace(/\/$/, '');
      const hash = window.location.hash;

      if (path === '/app-ads.txt' || path === '/ads' || hash === '#ads') {
        setActiveRoute('app-ads');
        document.title = 'app-ads.txt';
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (path === '/support' || hash === '#support') {
        setActiveRoute('support');
        document.title = 'Support & Help Desk | Cricket Master Line AI';
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (path === '/privacy' || hash === '#privacy') {
        setActiveRoute('privacy');
        document.title = 'Privacy Policy | Cricket Master Line AI';
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (path === '/terms' || hash === '#terms') {
        setActiveRoute('terms');
        document.title = 'Terms & Conditions | Cricket Master Line AI';
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setActiveRoute('home');
        document.title = 'Cricket Master Line AI | Cricket Scores & AI Analysis';
      }
    };

    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Reveal cards and section headings as they scroll into view
  useEffect(() => {
    if (activeRoute === 'app-ads') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('main .card-premium, main section h2')
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.classList.add('reveal-in');
          // Drop the helper classes afterwards so hover transitions behave normally
          timers.push(
            window.setTimeout(() => {
              el.classList.remove('reveal', 'reveal-in');
              el.style.removeProperty('--reveal-delay');
            }, 1300)
          );
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    targets.forEach((el) => {
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      el.style.setProperty('--reveal-delay', `${(siblings.indexOf(el) % 4) * 80}ms`);
      el.classList.add('reveal');
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      targets.forEach((el) => {
        el.classList.remove('reveal', 'reveal-in');
        el.style.removeProperty('--reveal-delay');
      });
    };
  }, [activeRoute]);

  const navigateTo = (route: string) => {
    if (route === 'ads' || route === 'app-ads') {
      setActiveRoute('app-ads');
      window.history.pushState({}, '', '/app-ads.txt');
      document.title = 'app-ads.txt';
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (route === 'support') {
      setActiveRoute('support');
      window.history.pushState({}, '', '/support');
      document.title = 'Support & Help Desk | Cricket Master Line AI';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (route === 'privacy') {
      setActiveRoute('privacy');
      window.history.pushState({}, '', '/privacy');
      document.title = 'Privacy Policy | Cricket Master Line AI';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (route === 'terms') {
      setActiveRoute('terms');
      window.history.pushState({}, '', '/terms');
      document.title = 'Terms & Conditions | Cricket Master Line AI';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActiveRoute('home');
      window.history.pushState({}, '', '/');
      document.title = 'Cricket Master Line AI | Cricket Scores & AI Analysis';
    }
  };

  const handleOpenDownload = () => {
    setIsDownloadModalOpen(true);
  };

  const handleCloseDownload = () => {
    setIsDownloadModalOpen(false);
  };

  const handleExploreAI = () => {
    if (activeRoute !== 'home') {
      setActiveRoute('home');
      setTimeout(() => {
        const el = document.getElementById('ai-analysis');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('ai-analysis');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (activeRoute === 'app-ads') {
    return (
      <div className="min-h-screen bg-[#0f0f0f] text-white p-4 font-mono text-sm selection:bg-white selection:text-black">
        <pre className="m-0 whitespace-pre-wrap font-mono">
          google.com, pub-1066929415605370, DIRECT, f08c47fec0942fa0
        </pre>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#10091F] text-white flex flex-col font-sans selection:bg-[#841770] selection:text-white">
      {/* Navigation Header */}
      <Header
        onOpenDownload={handleOpenDownload}
        activeRoute={activeRoute}
        onNavigate={navigateTo}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeRoute === 'support' && (
          <Support
            onBack={() => navigateTo('home')}
            onOpenDownload={handleOpenDownload}
          />
        )}

        {activeRoute === 'privacy' && (
          <PrivacyPolicy onBack={() => navigateTo('home')} />
        )}

        {activeRoute === 'terms' && (
          <TermsConditions onBack={() => navigateTo('home')} />
        )}

        {activeRoute === 'home' && (
          <>
            {/* Section B: Hero Section */}
            <HeroSection
              onOpenDownload={handleOpenDownload}
              onExploreAI={handleExploreAI}
            />

            {/* Section C: Value Proposition Strip */}
            <ValueProposition />

            {/* Section D: About the Application */}
            <AboutSection />

            {/* Section E: Core Features */}
            <FeaturesGrid />

            {/* Section F: AI Analysis Showcase */}
            <AIAnalysisSection />

            {/* Section G: How It Works */}
            <HowItWorks onOpenDownload={handleOpenDownload} />

            {/* Section H: Mobile App Showcase */}
            <AppShowcase onOpenDownload={handleOpenDownload} />

            {/* Section I: Why Choose Cricket Master Line AI */}
            <BenefitsSection />

            {/* Section J: FAQ Accordion */}
            <FAQAccordion />

            {/* Section K: Final Download CTA */}
            <DownloadCTA onOpenDownload={handleOpenDownload} />
          </>
        )}
      </main>

      {/* Section L: Footer */}
      <Footer
        onOpenDownload={handleOpenDownload}
        onNavigate={navigateTo}
      />

      {/* Central Configurable Download Modal */}
      <DownloadModal
        isOpen={isDownloadModalOpen}
        onClose={handleCloseDownload}
      />
    </div>
  );
}

export default App;
