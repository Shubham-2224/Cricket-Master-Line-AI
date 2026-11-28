import { siteConfig } from '../../config/siteConfig';

interface GooglePlayButtonProps {
  className?: string;
  size?: 'md' | 'lg';
}

export const GooglePlayIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 512 512" aria-hidden="true">
    <path fill="#00D7FE" d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z" />
    <path fill="#00F076" d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1z" />
    <path fill="#FFCE00" d="M472.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8z" />
    <path fill="#FF3A44" d="M104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
  </svg>
);

/** Google Play store badge linking straight to the official listing. */
export const GooglePlayButton = ({ className = '', size = 'lg' }: GooglePlayButtonProps) => {
  const isLarge = size === 'lg';

  return (
    <a
      href={siteConfig.downloads.androidPlayStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get Cricket Master Line AI on Google Play"
      className={`store-badge focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E879F9] ${className}`}
    >
      <GooglePlayIcon className={isLarge ? 'w-7 h-7 shrink-0' : 'w-5 h-5 shrink-0'} />
      <span className="text-left leading-none">
        <span className={`block uppercase tracking-[0.14em] text-white/70 ${isLarge ? 'text-[10px]' : 'text-[9px]'}`}>
          Get it on
        </span>
        <span className={`block font-semibold tracking-tight mt-1 ${isLarge ? 'text-lg' : 'text-sm'}`}>
          Google Play
        </span>
      </span>
    </a>
  );
};
