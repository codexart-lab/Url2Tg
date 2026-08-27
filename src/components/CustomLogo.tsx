import React from 'react';

interface CustomLogoProps {
  className?: string;
  size?: number;
}

export const CustomLogo: React.FC<CustomLogoProps> = ({ className = '', size = 38 }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        <defs>
          <linearGradient id="logoBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="50%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="planeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>
          <linearGradient id="accentArrow" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
        </defs>

        {/* Squircle Background Base */}
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="18"
          fill="url(#logoBgGrad)"
        />

        {/* Subtle Inner Ring */}
        <rect
          x="3.5"
          y="3.5"
          width="57"
          height="57"
          rx="16.5"
          stroke="#ffffff"
          strokeOpacity="0.2"
          strokeWidth="1.5"
        />

        {/* Link / URL Motif on Bottom-Left */}
        <path
          d="M17 38C15.3431 38 14 36.6569 14 35C14 33.3431 15.3431 32 17 32H23C24.6569 32 26 33.3431 26 35C26 36.6569 24.6569 38 23 38H17Z"
          stroke="#93c5fd"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M21 35H29"
          stroke="#bae6fd"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Upward Upload Beam */}
        <path
          d="M25 46V38"
          stroke="url(#accentArrow)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="2 3"
        />

        {/* Modern Telegram Paper-Plane / Flight Geometry */}
        <path
          d="M48 16L18 30.5L28 35.5L42 22.5L32 37.5L46 44.5L48 16Z"
          fill="url(#planeGrad)"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M28 35.5V43L32 37.5"
          fill="#cbd5e1"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
