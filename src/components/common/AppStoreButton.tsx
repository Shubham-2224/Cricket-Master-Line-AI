import { siteConfig } from '../../config/siteConfig';

interface AppStoreButtonProps {
  className?: string;
  size?: 'md' | 'lg';
}

export const AppleIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.56-.69.95-1.64.84-2.6-.82.03-1.83.56-2.41 1.24-.52.6-.97 1.57-.85 2.5.93.07 1.87-.47 2.42-1.14z" />
  </svg>
);

/** Apple App Store badge linking straight to the official listing. */
export const AppStoreButton = ({ className = '', size = 'lg' }: AppStoreButtonProps) => {
  const isLarge = size === 'lg';

  return (
    <a
      href={siteConfig.downloads.iosAppStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Cricket Master Line AI on the App Store"
      className={`store-badge focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E879F9] ${className}`}
    >
      <AppleIcon className={isLarge ? 'w-7 h-7 shrink-0' : 'w-5 h-5 shrink-0'} />
      <span className="text-left leading-none">
        <span className={`block uppercase tracking-[0.14em] text-white/70 ${isLarge ? 'text-[10px]' : 'text-[9px]'}`}>
          Download on the
        </span>
        <span className={`block font-semibold tracking-tight mt-1 ${isLarge ? 'text-lg' : 'text-sm'}`}>
          App Store
        </span>
      </span>
    </a>
  );
};
