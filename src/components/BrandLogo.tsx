interface BrandLogoProps {
  inverted?: boolean;
  className?: string;
}

/**
 * Single-line Dania Advertising wordmark with custom DA monogram SVG
 * derived from the official company profile emblem.
 */
export function BrandLogo({ inverted = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="46"
        height="36"
        viewBox="0 0 72 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Stylized D */}
        <path
          d="M8 10C8 8.5 9.2 7.5 11.5 7.5H20C32.5 7.5 39 14.5 39 26C39 38.5 30.8 46.5 18.5 46.5H10.5C9 46.5 8 45.5 8 44V10ZM15 13.5V40.5H18.2C26.4 40.5 31.6 35 31.6 26C31.6 17.8 26.8 13.5 18.5 13.5H15Z"
          fill="#009FE3"
        />
        {/* Stylized A */}
        <path
          d="M44.5 8L59.5 46.5H52L48.7 37.5H37.8L34.6 46.5H27.8L42.8 8H44.5ZM43.4 17.5L39.6 31.5H47L43.4 17.5Z"
          fill="#009FE3"
        />
        {/* Signature twin sweeping cyan & magenta accent arcs */}
        <path
          d="M17 37.5C28.5 31.5 48 28.5 67 20C64.5 25.5 55 31.5 38 35.5C28 37.8 20.5 39 17 37.5Z"
          fill="#009FE3"
        />
        <path
          d="M46 33.8C54.5 31.6 62 28.2 68 23.8C65.8 29 59.5 33.4 49.5 36.2L46 33.8Z"
          fill="#E6007E"
        />
      </svg>
      <span
        className={`font-display text-xl font-bold tracking-tight whitespace-nowrap shrink-0 sm:text-[1.35rem] ${
          inverted ? 'text-white' : 'text-[#0B111A]'
        }`}
      >
        Dania Advertising
      </span>
    </span>
  );
}
