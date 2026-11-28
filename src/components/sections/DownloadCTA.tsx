import { GooglePlayButton } from '../common/GooglePlayButton';

interface DownloadCTAProps {
  onOpenDownload: () => void;
}

export const DownloadCTA = ({ onOpenDownload }: DownloadCTAProps) => {
  return (
    <section className="relative py-24 md:py-32 bg-[#10091F] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="relative isolate rounded-[36px] bg-gradient-to-br from-[#2A0E6B] via-[#5F1582] to-[#841770] p-8 sm:p-12 md:p-20 text-center shadow-[0_30px_80px_-20px_rgba(132,23,112,0.6)] border border-white/15 overflow-hidden">

          {/* Decorative rings and sheen */}
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full border border-white/10 pointer-events-none -z-10" />
          <div className="absolute -bottom-32 -right-24 w-[28rem] h-[28rem] rounded-full border border-white/10 pointer-events-none -z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.18),transparent_60%)] pointer-events-none -z-10" />

          <div className="max-w-3xl mx-auto space-y-7">
            <div className="mx-auto h-16 w-16 rounded-2xl overflow-hidden ring-1 ring-white/40 shadow-2xl">
              <img
                src="/assets/app_icon.png"
                alt="Cricket Master Line AI app icon"
                className="w-full h-full object-cover"
              />
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-heading text-white leading-[1.05] tracking-[-0.03em] text-balance">
              Experience cricket with an AI edge.
            </h2>

            <p className="text-base sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
              Download Cricket Master Line AI and bring a smarter, more analytical perspective to
              every match you follow.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <GooglePlayButton />
              <button
                onClick={onOpenDownload}
                className="text-sm font-semibold text-white/85 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
              >
                Other platforms
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
