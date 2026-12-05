import { Download } from 'lucide-react';

interface AppShowcaseProps {
  onOpenDownload: () => void;
}

const screens = [
  {
    src: '/assets/screens/match-hub.jpg',
    title: 'Match Hub',
    desc: 'Live scores, trending series and top news on one home screen.',
  },
  {
    src: '/assets/screens/live-match.jpg',
    title: 'Live Match',
    desc: 'Ball-by-ball updates, run rate and win percentage as it happens.',
  },
  {
    src: '/assets/screens/ai-insights.jpg',
    title: 'AI Insights',
    desc: 'Ask your personal cricket assistant anything about the game.',
  },
  {
    src: '/assets/screens/fixtures.jpg',
    title: 'Fixtures',
    desc: 'Full series schedules with venues, dates and results.',
  },
  {
    src: '/assets/screens/upcoming-matches.jpg',
    title: 'Upcoming Matches',
    desc: 'See what is next across tours, leagues and qualifiers.',
  },
];

export const AppShowcase = ({ onOpenDownload }: AppShowcaseProps) => {
  return (
    <section id="screens" className="relative py-24 md:py-36 bg-[#0D0719] overflow-hidden">
      {/* Radiant brand glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gradient-to-tr from-[#3C1392]/30 to-[#841770]/25 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="eyebrow">
            <span>Inside the app</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] lg:leading-[1.08] font-bold font-heading text-white text-balance">
            Every part of the game, beautifully organised
          </h2>

          <p className="text-base sm:text-lg text-[#BDB4C9] leading-relaxed">
            From live scores to AI answers, here is a look at the screens you will use every match day.
          </p>
        </div>

        {/* Screens: swipeable row on small screens, five-up grid on desktop */}
        <div className="-mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 flex lg:grid lg:grid-cols-5 gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {screens.map((screen) => (
            <figure
              key={screen.title}
              className="group shrink-0 w-[68%] sm:w-[42%] md:w-[30%] lg:w-auto snap-center"
            >
              <div className="card-premium rounded-3xl overflow-hidden lg:group-hover:-translate-y-2">
                <img
                  src={screen.src}
                  alt={`${screen.title} screen of the Cricket Master Line AI app`}
                  width={720}
                  height={1558}
                  loading="lazy"
                  className="block w-full h-auto"
                />
              </div>
              <figcaption className="mt-4 px-1 text-center">
                <div className="text-base font-bold font-heading text-white">{screen.title}</div>
                <p className="mt-1 text-xs text-[#BDB4C9] leading-relaxed">{screen.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Central Download Prompt */}
        <div className="mt-14 text-center">
          <button
            onClick={onOpenDownload}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-bold text-white btn-primary hover:brightness-110 active:scale-95 transition-all shadow-[0_6px_25px_rgba(132,23,112,0.4)]"
          >
            <Download className="w-5 h-5" />
            <span>Download Cricket Master Line AI</span>
          </button>
          <p className="mt-4 text-xs text-[#8E83A2]">Available now for Android on Google Play and iPhone on the App Store</p>
        </div>

      </div>
    </section>
  );
};
