/**
 * Inline SVG icon set — single stroke language (1.6px, rounded),
 * no external icon dependency, no emoji-as-icon.
 */

interface IconProps {
  className?: string;
  filled?: boolean;
}

const base = 'h-5 w-5';

export const StarIcon = ({ className, filled }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinejoin="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5z" />
  </svg>
);

export const CartIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <path d="M3 4h2l2.6 12.2a1.5 1.5 0 001.5 1.2h7.9a1.5 1.5 0 001.5-1.2L20.5 8H6" />
    <circle cx="9.5" cy="21" r="1" />
    <circle cx="17.5" cy="21" r="1" />
  </svg>
);

export const HeartIcon = ({ className, filled }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinejoin="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <path d="M12 20.5S4 15.3 4 9.9A4.4 4.4 0 018.4 5.5c1.5 0 2.9.8 3.6 2a4.2 4.2 0 013.6-2A4.4 4.4 0 0120 9.9c0 5.4-8 10.6-8 10.6z" />
  </svg>
);

export const ArrowIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className ?? 'h-4 w-4'}
    aria-hidden="true"
  >
    <path d="M4 12h15M13 5.5L19.5 12 13 18.5" />
  </svg>
);

export const SearchIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l5 5" />
  </svg>
);

export const CloseIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);

export const MenuIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />
  </svg>
);

export const ShieldIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinejoin="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <path d="M12 2.8l7.5 2.8v6.1c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V5.6L12 2.8z" />
    <path d="M8.8 11.8l2.3 2.3 4.4-4.4" strokeLinecap="round" />
  </svg>
);

export const BoxIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinejoin="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <path d="M12 2.8l8.5 4.4v9.6L12 21.2l-8.5-4.4V7.2L12 2.8z" />
    <path d="M3.5 7.2L12 11.6l8.5-4.4M12 11.6v9.6" />
  </svg>
);

export const SparkIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" />
  </svg>
);

export const TrophyIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <path d="M7 4h10v5a5 5 0 01-10 0V4zM7 5.5H4.5A0 0 0 004.5 9 3.5 3.5 0 008 11M17 5.5h2.5A0 0 0 0119.5 9 3.5 3.5 0 0116 11" />
    <path d="M12 14v3.5M8.5 20.5h7M10 20.5v-3h4v3" />
  </svg>
);

export const LiveIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    className={className ?? base}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none" />
    <path d="M7.7 7.7a6 6 0 000 8.6M16.3 7.7a6 6 0 010 8.6M5 5a10 10 0 000 14M19 5a10 10 0 010 14" />
  </svg>
);

export const DiscordIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className ?? base} aria-hidden="true">
    <path d="M19.3 5.6A16.8 16.8 0 0015.1 4.3l-.2.4a15.5 15.5 0 00-5.8 0l-.2-.4a16.8 16.8 0 00-4.2 1.3A17.4 17.4 0 001.7 17.4a17 17 0 005.2 2.6l.7-1.5a11 11 0 01-1.7-.8l.4-.3a12 12 0 0011.4 0l.4.3c-.5.3-1.1.6-1.7.8l.7 1.5a17 17 0 005.2-2.6A17.3 17.3 0 0019.3 5.6zM8.7 14.8c-1 0-1.9-.9-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.9 2.1-1.9 2.1zm6.6 0c-1 0-1.9-.9-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z" />
  </svg>
);

export const InstagramIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    className={className ?? base}
    aria-hidden="true"
  >
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

export const TikTokIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className ?? base} aria-hidden="true">
    <path d="M16.6 3c.4 2 1.7 3.4 3.9 3.6v3c-1.5 0-2.9-.5-3.9-1.2v6.4a5.9 5.9 0 11-5.9-5.9c.3 0 .7 0 1 .1v3.1a2.8 2.8 0 101.9 2.7V3h3z" />
  </svg>
);
