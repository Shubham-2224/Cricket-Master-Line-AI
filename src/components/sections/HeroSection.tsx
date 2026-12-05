import React from 'react';
import { Sparkles, ChevronRight, ShieldCheck, Cpu, Smartphone } from 'lucide-react';
import { PhoneMockup } from '../common/PhoneMockup';
import { GooglePlayButton } from '../common/GooglePlayButton';
import { AppStoreButton } from '../common/AppStoreButton';

interface HeroSectionProps {
  onOpenDownload: () => void;
  onExploreAI: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreAI }) => {
  return (
    <section
      id="home"
      className="relative isolate min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center overflow-hidden"
    >
      {/* Background Stadium Visual with Dark Overlay */}
      <div className="absolute inset-0 -z-20 overflow-hidden pointer-events-none">
        <img
          src="/assets/cricket_stadium_hero.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-35 scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#10091F]/85 via-[#10091F]/75 to-[#10091F]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(16,9,31,0.55)_60%,#10091F_100%)]" />
      </div>

      {/* Fine grid + atmospheric glows */}
      <div className="page-grid -z-10" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 w-[700px] h-[380px] bg-gradient-to-r from-[#3C1392]/45 to-[#841770]/30 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 -z-10 w-[320px] h-[320px] bg-[#841770]/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">

          {/* Left Column: Headline and Positioning */}
          <div className="hero-rise lg:col-span-7 text-center lg:text-left space-y-7">

            <div className="eyebrow">
              <span>Now available on Google Play &amp; App Store</span>
            </div>

            <h1 className="text-[2.6rem] sm:text-6xl lg:text-[4.5rem] font-bold font-heading text-white leading-[1.04] tracking-[-0.035em] text-balance">
              Cricket, understood{' '}
              <span className="text-gradient">beyond the score.</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#CFC6DD] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Cricket Master Line AI brings cricket scores and AI-powered match analysis together
              in one refined mobile experience — built for fans who want the story behind every
              number.
            </p>

            {/* Call To Action Buttons */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <GooglePlayButton />
              <AppStoreButton />

              <button
                onClick={onExploreAI}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[14px] text-base font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 backdrop-blur-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E879F9]"
              >
                <Sparkles className="w-4 h-4 text-[#E879F9]" />
                <span>Explore AI Features</span>
                <ChevronRight className="w-4 h-4 text-[#BDB4C9]" />
              </button>
            </div>

            {/* Trust Points */}
            <div className="pt-7 border-t border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 text-sm text-[#BDB4C9]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C4B5FD]" />
                <span>Official Google Play &amp; App Store release</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#E879F9]" />
                <span>AI-powered match analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#C4B5FD]" />
                <span>Designed for mobile</span>
              </div>
            </div>
          </div>

          {/* Right Column: Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center items-center relative">

            <div className="hidden sm:flex absolute bottom-16 -right-4 z-20 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#150D27]/85 backdrop-blur-xl border border-white/10 shadow-2xl">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ADE80]" />
              </span>
              <span className="text-xs font-semibold text-white">Live on Android &amp; iOS</span>
            </div>

            <PhoneMockup showBadge={false} />
          </div>

        </div>
      </div>
    </section>
  );
};
