import { useEffect } from 'react';
import { X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { GooglePlayIcon } from './GooglePlayButton';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AppleIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.56-.69.95-1.64.84-2.6-.82.03-1.83.56-2.41 1.24-.52.6-.97 1.57-.85 2.5.93.07 1.87-.47 2.42-1.14z" />
  </svg>
);

const liveRowClass =
  'flex items-center justify-between w-full px-5 py-4 rounded-2xl bg-[#050308] border border-white/20 text-white hover:border-[#E879F9]/60 hover:-translate-y-0.5 transition-all shadow-lg group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E879F9]';

const pendingRowClass =
  'flex items-center justify-between w-full px-5 py-4 rounded-2xl bg-white/[0.03] border border-white/10 text-white/80';

export const DownloadModal = ({ isOpen, onClose }: DownloadModalProps) => {
  const { downloads } = siteConfig;
  const androidLive = downloads.isAndroidLive && !!downloads.androidPlayStoreUrl;
  const iosLive = downloads.isIosLive && !!downloads.iosAppStoreUrl;

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-[#150D27] border border-white/10 p-6 md:p-8 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background ambient glow */}
        <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#841770]/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[#3C1392]/30 blur-3xl pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#BDB4C9] hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E879F9]"
          aria-label="Close download dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="relative flex flex-col items-center text-center">
          <div className="h-16 w-16 rounded-2xl overflow-hidden ring-1 ring-white/20 shadow-xl">
            <img
              src="/assets/app_icon.png"
              alt="Cricket Master Line AI app icon"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 id="download-modal-title" className="mt-4 text-2xl font-bold font-heading text-white">
            Get Cricket Master Line AI
          </h3>
          <p className="mt-1.5 text-sm text-[#BDB4C9]">
            Cricket scores and AI-powered analysis, in your pocket.
          </p>
        </div>

        {/* Store rows */}
        <div className="relative space-y-3 mt-7">
          {androidLive ? (
            <a
              href={downloads.androidPlayStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={liveRowClass}
            >
              <div className="flex items-center gap-3.5">
                <GooglePlayIcon className="w-7 h-7" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-[0.14em] text-white/60">Get it on</div>
                  <div className="text-base font-semibold">Google Play</div>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          ) : (
            <div className={pendingRowClass}>
              <div className="flex items-center gap-3.5">
                <GooglePlayIcon className="w-7 h-7 opacity-60" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-[0.14em] text-white/50">Android</div>
                  <div className="text-base font-semibold">Google Play</div>
                </div>
              </div>
              <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-white/5 text-[#C4B5FD] border border-white/10">
                Coming soon
              </span>
            </div>
          )}

          {iosLive ? (
            <a
              href={downloads.iosAppStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={liveRowClass}
            >
              <div className="flex items-center gap-3.5">
                <AppleIcon className="w-7 h-7" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-[0.14em] text-white/60">Download on the</div>
                  <div className="text-base font-semibold">App Store</div>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          ) : (
            <div className={pendingRowClass}>
              <div className="flex items-center gap-3.5">
                <AppleIcon className="w-7 h-7 text-white/50" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-[0.14em] text-white/50">iPhone</div>
                  <div className="text-base font-semibold">App Store</div>
                </div>
              </div>
              <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-white/5 text-[#C4B5FD] border border-white/10">
                Coming soon
              </span>
            </div>
          )}
        </div>

        <div className="relative mt-6 flex items-start gap-2.5 text-xs text-[#8E83A2] leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-[#C4B5FD] shrink-0 mt-0.5" />
          <span>{downloads.statusNote}</span>
        </div>
      </div>
    </div>
  );
};
