/** Icons from the prototype (IC/TGSVG/ARR/CHK/INFO/SOL_ICO) plus product and business glyphs. No hooks: usable in client islands too. All decorative. */
import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size: number, sw: number): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: sw,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
});

export const TelegramIcon = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path
      fill="currentColor"
      d="M21.6 4.2 18.4 19.4c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L5.9 13.1 1.1 11.6c-1-.3-1-1 .2-1.5L20.3 2.8c.9-.3 1.6.2 1.3 1.4Z"
    />
  </svg>
);
export const ArrowIcon = ({ size = 16, ...p }: P) => (
  <svg {...base(size, 2)} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ChevronsRightIcon = ({ size = 14, ...p }: P) => (
  <svg {...base(size, 1.8)} {...p}>
    <path d="M12.5 18s6-4.42 6-6-6-6-6-6" />
    <path d="M5.5 18s6-4.42 6-6-6-6-6-6" />
  </svg>
);
export const ChevronDownIcon = ({ size = 14, ...p }: P) => (
  <svg {...base(size, 2.2)} {...p}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);
export const CheckIcon = ({ size = 18, ...p }: P) => (
  <svg {...base(size, 2.4)} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const InfoIcon = ({ size = 16, ...p }: P) => (
  <svg {...base(size, 2)} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 7.5v.5" />
  </svg>
);
export const MenuIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, 1.8)} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = ({ size = 20, ...p }: P) => (
  <svg {...base(size, 1.8)} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const WALLET = (
  <>
    <path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
    <path d="M4 7l11-3v3" />
    <circle cx="16" cy="13.5" r="1.2" />
  </>
);
const CARD = (
  <>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M2.5 10h19M6 15h4" />
  </>
);
const SHIELD = <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />;

/** One glyph per product (keys = ProductId). */
const SOL_PATHS = {
  wallet: WALLET,
  cards: CARD,
  qr: (
    <>
      <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1" />
      <rect x="14" y="3.5" width="6.5" height="6.5" rx="1" />
      <rect x="3.5" y="14" width="6.5" height="6.5" rx="1" />
      <path d="M14 14h2.5v2.5M20.5 14v6.5H17M14 18.5v2" />
    </>
  ),
  payouts: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z" />
    </>
  ),
  ramp: <path d="M7 20V4M3 8l4-4 4 4M17 4v16M13 16l4 4 4-4" />,
  aml: (
    <>
      {SHIELD}
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  whitelabel: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
} as const;
export const SolutionIcon = ({ id, size = 22, ...p }: P & { id: keyof typeof SOL_PATHS }) => (
  <svg {...base(size, 1.9)} {...p}>
    {SOL_PATHS[id]}
  </svg>
);

/** Business types of the calculator (keys = BusinessId). */
const BIZ_PATHS = {
  cryptoWallet: WALLET,
  exchanger: <path d="M4 8h15l-4-4M20 16H5l4 4" />,
  vpn: SHIELD,
  blogger: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.6-3.6 3.3-6 6.5-6s5.9 2.4 6.5 6" />
      <path d="M15.5 4.6a3.5 3.5 0 0 1 0 6.8M18 14.5c2 .8 3.2 2.8 3.5 5.5" />
    </>
  ),
  cardProvider: CARD,
  exchange: <path d="M4 20h16M7 16v-4M11 16V8M15 16v-6M19 16V5" />,
  startup: (
    <>
      <path d="M5.5 15.5C4 17 3.5 20.5 3.5 20.5s3.5-.5 5-2" />
      <path d="M9 15l-3-3c1-3.6 4.6-9 12.5-9 0 7.9-5.4 11.5-9 12.5z" />
      <circle cx="15" cy="9" r="1.6" />
    </>
  ),
  other: <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M3 21h18M8 8h2M8 12h2M8 16h2" />,
} as const;
export const BusinessIcon = ({ id, size = 22, ...p }: P & { id: keyof typeof BIZ_PATHS }) => (
  <svg {...base(size, 1.8)} {...p}>
    {BIZ_PATHS[id]}
  </svg>
);
