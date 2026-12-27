import { forwardRef } from 'react';

const iconStyle = {
  width: '100%',
  height: '100%',
};

export const DesignServicesIcon = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={iconStyle}
    {...props}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="designGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2575D5" stopOpacity="0.95" />
        <stop offset="50%" stopColor="#1245A8" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#0D4A8A" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id="designGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F5D442" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#F5D442" stopOpacity="0.05" />
      </linearGradient>
      <radialGradient id="designGlow" cx="50%" cy="30%" r="60%">
        <stop offset="0%" stopColor="#2575D5" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#2575D5" stopOpacity="0" />
      </radialGradient>
      <filter id="designSoftShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#2575D5" floodOpacity="0.15" />
      </filter>
      <filter id="designInnerGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <rect x="1" y="1" width="62" height="62" rx="16" fill="url(#designGrad1)" filter="url(#designSoftShadow)" />
    <rect x="1" y="1" width="62" height="62" rx="16" fill="url(#designGrad2)" />

    <g filter="url(#designInnerGlow)">
      <path
        d="M18 44c0-2.2 1.8-4 4-4h16c2.2 0 4 1.8 4 4v2H18v-2z"
        fill="url(#designGrad2)"
        opacity="0.4"
      />
      <path
        d="M22 44c0-1.1.9-2 2-2h12c1.1 0 2 .9 2 2v2H22v-2z"
        fill="#F5D442"
        opacity="0.6"
      />

      <ellipse cx="20" cy="20" rx="6" ry="6" fill="#2575D5" opacity="0.2" />
      <ellipse cx="20" cy="20" rx="4" ry="4" fill="#2575D5" opacity="0.4" />
      <ellipse cx="20" cy="20" rx="1.5" ry="1.5" fill="#F5D442" />

      <path
        d="M32 16c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8z"
        stroke="#2575D5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M32 20v12M24 32h16"
        stroke="#2575D5"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="32" cy="32" r="1.5" fill="#F5D442" opacity="0.8" />
      <circle cx="24" cy="32" r="1.5" fill="#2575D5" opacity="0.6" />
      <circle cx="40" cy="32" r="1.5" fill="#2575D5" opacity="0.6" />

      <path
        d="M48 28c0-3.3-2.7-6-6-6s-6 2.7-6 6"
        stroke="#2575D5"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
      />
      <path
        d="M48 36c0 3.3-2.7 6-6 6s-6-2.7-6-6"
        stroke="#F5D442"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <circle cx="42" cy="32" r="2" fill="#2575D5" opacity="0.2" />
      <circle cx="42" cy="32" r="1" fill="#F5D442" opacity="0.7" />
    </g>

    <rect x="1" y="1" width="62" height="62" rx="16" fill="none" stroke="url(#designGrad1)" strokeWidth="1.5" opacity="0.3" />
  </svg>
));

DesignServicesIcon.displayName = 'DesignServicesIcon';

export const WebDigitalIcon = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={iconStyle}
    {...props}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="webGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2575D5" stopOpacity="0.95" />
        <stop offset="50%" stopColor="#1245A8" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#0A3366" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id="webGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#2575D5" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#2575D5" stopOpacity="0.03" />
      </linearGradient>
      <radialGradient id="webGlow" cx="70%" cy="20%" r="70%">
        <stop offset="0%" stopColor="#2575D5" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#2575D5" stopOpacity="0" />
      </radialGradient>
      <filter id="webSoftShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#2575D5" floodOpacity="0.18" />
      </filter>
      <filter id="webInnerGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <rect x="1" y="1" width="62" height="62" rx="16" fill="url(#webGrad1)" filter="url(#webSoftShadow)" />
    <rect x="1" y="1" width="62" height="62" rx="16" fill="url(#webGrad2)" />

    <g filter="url(#webInnerGlow)">
      <rect x="14" y="14" width="36" height="36" rx="6" fill="none" stroke="#2575D5" strokeWidth="1.5" opacity="0.35" />
      <rect x="14" y="14" width="36" height="36" rx="6" fill="#2575D5" opacity="0.06" />

      <rect x="18" y="18" width="8" height="3" rx="1.5" fill="#2575D5" opacity="0.6" />
      <rect x="18" y="23" width="20" height="1.5" rx="0.75" fill="#2575D5" opacity="0.3" />
      <rect x="18" y="26.5" width="28" height="1.5" rx="0.75" fill="#2575D5" opacity="0.25" />
      <rect x="18" y="30" width="15" height="1.5" rx="0.75" fill="#2575D5" opacity="0.2" />

      <rect x="18" y="36" width="12" height="8" rx="2" fill="#F5D442" opacity="0.4" />
      <rect x="34" y="36" width="12" height="8" rx="2" fill="#2575D5" opacity="0.3" />

      <rect x="18" y="46" width="28" height="1.5" rx="0.75" fill="#2575D5" opacity="0.2" />
      <rect x="18" y="49.5" width="20" height="1.5" rx="0.75" fill="#2575D5" opacity="0.15" />

      <rect x="44" y="20" width="4" height="4" rx="1" fill="#F5D442" opacity="0.7" />
      <rect x="44" y="26" width="4" height="4" rx="1" fill="#2575D5" opacity="0.5" />
      <rect x="44" y="32" width="4" height="4" rx="1" fill="#2575D5" opacity="0.3" />
      <rect x="44" y="38" width="4" height="4" rx="1" fill="#2575D5" opacity="0.2" />

      <circle cx="52" cy="48" r="4" fill="none" stroke="#F5D442" strokeWidth="1.5" opacity="0.5" />
      <circle cx="52" cy="48" r="2" fill="#F5D442" opacity="0.6" />
    </g>

    <rect x="1" y="1" width="62" height="62" rx="16" fill="none" stroke="url(#webGrad1)" strokeWidth="1.5" opacity="0.3" />
  </svg>
));

WebDigitalIcon.displayName = 'WebDigitalIcon';

export const ITSoftwareSetupIcon = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={iconStyle}
    {...props}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="itGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0D4A8A" stopOpacity="0.95" />
        <stop offset="50%" stopColor="#0A3366" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#2575D5" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="itGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#2575D5" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#2575D5" stopOpacity="0.03" />
      </linearGradient>
      <radialGradient id="itGlow" cx="30%" cy="70%" r="65%">
        <stop offset="0%" stopColor="#2575D5" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#2575D5" stopOpacity="0" />
      </radialGradient>
      <filter id="itSoftShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#0D4A8A" floodOpacity="0.2" />
      </filter>
      <filter id="itInnerGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <rect x="1" y="1" width="62" height="62" rx="16" fill="url(#itGrad1)" filter="url(#itSoftShadow)" />
    <rect x="1" y="1" width="62" height="62" rx="16" fill="url(#itGrad2)" />

    <g filter="url(#itInnerGlow)">
      <rect x="10" y="28" width="20" height="24" rx="4" fill="#2575D5" opacity="0.15" />
      <rect x="10" y="28" width="20" height="24" rx="4" fill="none" stroke="#2575D5" strokeWidth="1.5" opacity="0.35" />

      <rect x="14" y="30" width="12" height="2" rx="1" fill="#2575D5" opacity="0.5" />
      <rect x="14" y="34" width="12" height="1.5" rx="0.75" fill="#2575D5" opacity="0.35" />
      <rect x="14" y="37.5" width="12" height="1.5" rx="0.75" fill="#2575D5" opacity="0.3" />
      <rect x="14" y="41" width="12" height="1.5" rx="0.75" fill="#2575D5" opacity="0.25" />

      <rect x="14" y="46" width="5" height="3" rx="1" fill="#F5D442" opacity="0.6" />
      <rect x="21" y="46" width="5" height="3" rx="1" fill="#2575D5" opacity="0.4" />

      <rect x="38" y="20" width="16" height="12" rx="3" fill="#2575D5" opacity="0.12" />
      <rect x="38" y="20" width="16" height="12" rx="3" fill="none" stroke="#2575D5" strokeWidth="1.5" opacity="0.3" />
      <circle cx="42" cy="26" r="2.5" fill="#2575D5" opacity="0.4" />
      <circle cx="50" cy="26" r="2.5" fill="#F5D442" opacity="0.5" />

      <path
        d="M30 28 L38 28 M30 40 L38 40"
        stroke="#2575D5"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.25"
        strokeDasharray="4 4"
      />

      <rect x="46" y="40" width="8" height="12" rx="2" fill="#2575D5" opacity="0.1" />
      <rect x="46" y="40" width="8" height="12" rx="2" fill="none" stroke="#2575D5" strokeWidth="1" opacity="0.25" />
      <rect x="48" y="43" width="4" height="6" rx="1" fill="#F5D442" opacity="0.4" />

      <ellipse cx="50" cy="18" rx="3" ry="2" fill="#F5D442" opacity="0.3" />
      <ellipse cx="50" cy="18" rx="1.5" ry="1" fill="#F5D442" opacity="0.6" />
    </g>

    <rect x="1" y="1" width="62" height="62" rx="16" fill="none" stroke="url(#itGrad1)" strokeWidth="1.5" opacity="0.3" />
  </svg>
));

ITSoftwareSetupIcon.displayName = 'ITSoftwareSetupIcon';

export const CustomDevelopmentIcon = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={iconStyle}
    {...props}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="devGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1245A8" stopOpacity="0.95" />
        <stop offset="50%" stopColor="#0D4A8A" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#2575D5" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="devGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F5D442" stopOpacity="0.25" />
        <stop offset="50%" stopColor="#2575D5" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#F5D442" stopOpacity="0.05" />
      </linearGradient>
      <radialGradient id="devGlow" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#2575D5" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#2575D5" stopOpacity="0" />
      </radialGradient>
      <filter id="devSoftShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#1245A8" floodOpacity="0.2" />
      </filter>
      <filter id="devInnerGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <rect x="1" y="1" width="62" height="62" rx="16" fill="url(#devGrad1)" filter="url(#devSoftShadow)" />
    <rect x="1" y="1" width="62" height="62" rx="16" fill="url(#devGrad2)" />

    <g filter="url(#devInnerGlow)">
      <path
        d="M18 20 L24 14 L32 20 L24 26 Z"
        fill="#2575D5"
        opacity="0.15"
      />
      <path
        d="M18 20 L24 14 L32 20 L24 26 Z"
        fill="none"
        stroke="#2575D5"
        strokeWidth="1.5"
        opacity="0.35"
      />
      <circle cx="24" cy="20" r="3" fill="#F5D442" opacity="0.5" />

      <path
        d="M40 20 L46 14 L54 20 L46 26 Z"
        fill="#2575D5"
        opacity="0.15"
      />
      <path
        d="M40 20 L46 14 L54 20 L46 26 Z"
        fill="none"
        stroke="#2575D5"
        strokeWidth="1.5"
        opacity="0.35"
      />
      <circle cx="46" cy="20" r="3" fill="#2575D5" opacity="0.4" />

      <path
        d="M32 20 L32 32"
        stroke="#2575D5"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d="M24 20 L46 20"
        stroke="#2575D5"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.2"
      />

      <path
        d="M20 44 L28 38 L36 44 L28 50 Z"
        fill="#2575D5"
        opacity="0.15"
      />
      <path
        d="M20 44 L28 38 L36 44 L28 50 Z"
        fill="none"
        stroke="#2575D5"
        strokeWidth="1.5"
        opacity="0.35"
      />
      <circle cx="28" cy="44" r="3" fill="#F5D442" opacity="0.5" />

      <path
        d="M44 38 L36 44 L44 50"
        fill="none"
        stroke="#2575D5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.4"
      />

      <rect x="18" y="24" width="4" height="4" rx="1" fill="#F5D442" opacity="0.3" />
      <rect x="42" y="24" width="4" height="4" rx="1" fill="#2575D5" opacity="0.25" />
      <rect x="26" y="42" width="4" height="4" rx="1" fill="#2575D5" opacity="0.2" />
      <rect x="34" y="42" width="4" height="4" rx="1" fill="#F5D442" opacity="0.25" />
    </g>

    <rect x="1" y="1" width="62" height="62" rx="16" fill="none" stroke="url(#devGrad1)" strokeWidth="1.5" opacity="0.3" />
  </svg>
));

CustomDevelopmentIcon.displayName = 'CustomDevelopmentIcon';

export const ValueIcon1 = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ ...iconStyle, width: '100%', height: '100%' }}
    {...props}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="val1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2575D5" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#0D4A8A" stopOpacity="0.95" />
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="22" fill="url(#val1Grad)" opacity="0.15" />
    <circle cx="24" cy="24" r="20" fill="none" stroke="#2575D5" strokeWidth="1.5" opacity="0.3" />

    <path
      d="M24 14 L24 34 M14 24 L34 24"
      stroke="#2575D5"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.5"
    />
    <circle cx="24" cy="24" r="6" fill="none" stroke="#F5D442" strokeWidth="2" opacity="0.6" />
    <circle cx="24" cy="24" r="3" fill="#F5D442" opacity="0.8" />
  </svg>
));

ValueIcon1.displayName = 'ValueIcon1';

export const ValueIcon2 = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ ...iconStyle, width: '100%', height: '100%' }}
    {...props}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="val2Grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0D4A8A" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#2575D5" stopOpacity="0.9" />
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="22" fill="url(#val2Grad)" opacity="0.15" />
    <circle cx="24" cy="24" r="20" fill="none" stroke="#2575D5" strokeWidth="1.5" opacity="0.3" />

    <path
      d="M16 24 L20 28 L32 20"
      stroke="#2575D5"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.6"
    />
    <circle cx="24" cy="24" r="8" fill="none" stroke="#F5D442" strokeWidth="1.5" opacity="0.4" strokeDasharray="6 4" />
  </svg>
));

ValueIcon2.displayName = 'ValueIcon2';

export const ValueIcon3 = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ ...iconStyle, width: '100%', height: '100%' }}
    {...props}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="val3Grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2575D5" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#1245A8" stopOpacity="0.95" />
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="22" fill="url(#val3Grad)" opacity="0.15" />
    <circle cx="24" cy="24" r="20" fill="none" stroke="#2575D5" strokeWidth="1.5" opacity="0.3" />

    <path
      d="M16 28 L24 20 L32 28"
      stroke="#2575D5"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.6"
      fill="none"
    />
    <path
      d="M24 20 L24 36"
      stroke="#F5D442"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.5"
    />
    <circle cx="24" cy="20" r="3" fill="#F5D442" opacity="0.6" />
    <circle cx="24" cy="36" r="3" fill="#2575D5" opacity="0.4" />
  </svg>
));

ValueIcon3.displayName = 'ValueIcon3';

export const ValueIcon4 = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ ...iconStyle, width: '100%', height: '100%' }}
    {...props}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="val4Grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0D4A8A" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#2575D5" stopOpacity="0.9" />
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="22" fill="url(#val4Grad)" opacity="0.15" />
    <circle cx="24" cy="24" r="20" fill="none" stroke="#2575D5" strokeWidth="1.5" opacity="0.3" />

    <path
      d="M18 24 L30 24"
      stroke="#2575D5"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.5"
    />
    <path
      d="M24 18 L24 30"
      stroke="#F5D442"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.5"
    />
    <circle cx="24" cy="24" r="8" fill="none" stroke="#2575D5" strokeWidth="1.5" opacity="0.3" strokeDasharray="8 4" />
  </svg>
));

ValueIcon4.displayName = 'ValueIcon4';

export const ContactMailIcon = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={iconStyle}
    {...props}
    aria-hidden="true"
  >
    <path
      d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"
      stroke="#2575D5"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

ContactMailIcon.displayName = 'ContactMailIcon';

export const ContactPhoneIcon = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={iconStyle}
    {...props}
    aria-hidden="true"
  >
    <path
      d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z"
      stroke="#2575D5"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

ContactPhoneIcon.displayName = 'ContactPhoneIcon';

export const ContactLocationIcon = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={iconStyle}
    {...props}
    aria-hidden="true"
  >
    <path
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z"
      stroke="#2575D5"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="11" r="3" stroke="#2575D5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
));

ContactLocationIcon.displayName = 'ContactLocationIcon';

export const WhatsAppIcon = forwardRef((props, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
));

WhatsAppIcon.displayName = 'WhatsAppIcon';