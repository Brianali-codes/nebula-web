import { useId } from 'react';

interface NebulaLogoProps {
  size?: number;
  showWordmark?: boolean;
  primary?: string;
  secondary?: string;
}

export function NebulaLogo({
  size = 28,
  showWordmark = false,
  primary = '#F5A665',
  secondary = '#38BDF8',
}: NebulaLogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gradId = `nebulaGrad_${uid}`;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="8"
            y1="8"
            x2="56"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={primary} />
            <stop offset="100%" stopColor={secondary} />
          </linearGradient>
        </defs>

        <circle
          cx="32"
          cy="32"
          r="26"
          stroke={`url(#${gradId})`}
          strokeWidth="2.5"
          strokeOpacity="0.34"
        />
        <path
          d="M11 38C15 24 31 15 47 19C53 20.5 55 25 53 30C49 41 33 49 17 45"
          stroke={`url(#${gradId})`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M21 26C26 20 38 19 44 25"
          stroke={secondary}
          strokeWidth="2.2"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <path
          d="M32 21L34.6 29.4L43 32L34.6 34.6L32 43L29.4 34.6L21 32L29.4 29.4L32 21Z"
          fill={`url(#${gradId})`}
        />
      </svg>

      {showWordmark && (
        <span className="text-sm font-extrabold tracking-[0.24em] text-white">
          NEBULA
        </span>
      )}
    </span>
  );
}