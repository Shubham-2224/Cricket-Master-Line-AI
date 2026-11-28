import React from 'react';
import {
  Trophy,
  Brain,
  Compass,
  LineChart,
  Smartphone,
  Cpu,
} from 'lucide-react';

export const FeaturesGrid: React.FC = () => {
  const features = [
    {
      icon: Trophy,
      title: 'Cricket Score Experience',
      description:
        'Stay connected to the game with a fast, mobile-first cricket score experience, available inside the app.',
      badge: 'Mobile App',
    },
    {
      icon: Brain,
      title: 'AI Cricket Analysis',
      description:
        'AI-powered analysis that surfaces the insights hiding behind the numbers.',
      badge: 'AI Core',
    },
    {
      icon: Compass,
      title: 'Match Insights',
      description:
        'Contextual information designed to help you understand every match more deeply.',
      badge: 'Context',
    },
    {
      icon: LineChart,
      title: 'Performance Understanding',
      description:
        'A sharper, more analytical perspective on performance and match information.',
      badge: 'Analytics',
    },
    {
      icon: Smartphone,
      title: 'Modern Mobile Experience',
      description:
        'A polished, dedicated app built for people who live and breathe cricket.',
      badge: 'Native Feel',
    },
    {
      icon: Cpu,
      title: 'Cricket Intelligence',
      description:
        'Cricket information and AI-assisted analysis, united in one seamless product.',
      badge: 'Intelligence',
    },
  ];

  return (
    <section id="features" className="relative py-24 md:py-32 bg-[#10091F]">
      {/* Background glowing glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#841770]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="eyebrow">
            <span>Features</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] lg:leading-[1.08] font-bold font-heading text-white text-balance">
            Designed for meaningful cricket insight
          </h2>

          <p className="text-base sm:text-lg text-[#BDB4C9] leading-relaxed">
            Cricket Master Line AI focuses on bringing clarity, context, and analytical depth to cricket
            followers through its dedicated mobile application.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative p-8 rounded-3xl card-premium hover:border-[#841770]/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(132,23,112,0.2)] flex flex-col justify-between"
              >
                <div>
                  {/* Top Icon and Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3C1392] to-[#841770] text-white shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-medium tracking-wide uppercase px-2.5 py-1 rounded-full bg-white/5 text-[#C4B5FD] border border-white/5">
                      {feature.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold font-heading text-white tracking-tight mb-3 group-hover:text-[#E879F9] transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#BDB4C9] leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Subtle Card Footer Indicator */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#8E83A2]">
                  <span>In the app</span>
                  <div className="h-1.5 w-1.5 rounded-full bg-[#E879F9]/50 group-hover:bg-[#E879F9] transition-colors" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
