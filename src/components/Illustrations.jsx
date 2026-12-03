import React from 'react';

export function CubeLogo({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="20" fill="#B8BCFF" />
      <g stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <polygon points="20,9 30,14.5 30,25.5 20,31 10,25.5 10,14.5" fill="rgba(255,255,255,0.12)" />
        <polyline points="10,14.5 20,20 30,14.5" />
        <line x1="20" y1="20" x2="20" y2="31" />
        <line x1="20" y1="9" x2="20" y2="20" strokeDasharray="2 2" strokeOpacity="0.65" />
      </g>
    </svg>
  );
}

export function JacobAvatar({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="22" fill="#C2C7FF" />
      {/* Shoulders */}
      <path d="M9 40c1.5-6.5 6.5-10 13-10s11.5 3.5 13 10" fill="#5D63D8" />
      {/* Neck */}
      <rect x="19" y="26" width="6" height="6" rx="3" fill="#F4C7A1" />
      {/* Ears */}
      <circle cx="13" cy="21" r="2.6" fill="#EEB98E" />
      <circle cx="31" cy="21" r="2.6" fill="#EEB98E" />
      {/* Face */}
      <rect x="13.5" y="11" width="17" height="17.5" rx="8.5" fill="#F8D2B0" />
      {/* Hair */}
      <path
        d="M13 18.5c0-5.5 4-9.5 9-9.5s9 3.8 9 9c-1.8-2.2-4.5-3.4-8.8-3.4-4.2 0-7 1.3-9.2 3.9z"
        fill="#5A3928"
      />
      {/* Eyes */}
      <circle cx="18.5" cy="19.5" r="1.3" fill="#23252C" />
      <circle cx="25.5" cy="19.5" r="1.3" fill="#23252C" />
      {/* Brows */}
      <path d="M16.8 17.2c1-.7 2.2-.7 3.2 0" stroke="#5A3928" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M24 17.2c1-.7 2.2-.7 3.2 0" stroke="#5A3928" strokeWidth="1.2" strokeLinecap="round" />
      {/* Smile */}
      <path d="M19.5 23.8c1.5 1.3 3.5 1.3 5 0" stroke="#C97C5D" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function MiniAvatar({ bg = '#FDE68A', hair = '#4A2C1D', shirt = '#6366F1', size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="16" fill={bg} />
      <path d="M6 30c1.4-4.8 5-7.5 10-7.5s8.6 2.7 10 7.5" fill={shirt} />
      <circle cx="16" cy="14.5" r="6.2" fill="#F7CFA9" />
      <path d="M9.8 14c0-3.8 2.8-6.4 6.2-6.4s6.2 2.6 6.2 6.4c-1.5-1.5-3.5-2.2-6.2-2.2-2.7 0-4.7.7-6.2 2.2z" fill={hair} />
      <circle cx="13.8" cy="14.8" r="0.9" fill="#1F2937" />
      <circle cx="18.2" cy="14.8" r="0.9" fill="#1F2937" />
      <path d="M14.3 17.6c1 .8 2.4.8 3.4 0" stroke="#B87356" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function TrophyIllustration() {
  return (
    <svg width="96" height="106" viewBox="0 0 110 120" fill="none" style={{ filter: 'drop-shadow(0 10px 16px rgba(34, 36, 58, 0.25))' }}>
      {/* Sparkles */}
      <path d="M22 22l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="#FDE68A" opacity="0.9" />
      <circle cx="92" cy="20" r="2.5" fill="#F9A8D4" />
      <circle cx="16" cy="64" r="2" fill="#FFFFFF" opacity="0.7" />
      {/* Handles */}
      <path
        d="M32 34c-11 0-16 8-14 17 2 9 11 13 19 12"
        stroke="#FBBF24"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M78 34c11 0 16 8 14 17-2 9-11 13-19 12"
        stroke="#F59E0B"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Stem & Base */}
      <rect x="49" y="74" width="12" height="16" rx="4" fill="#F59E0B" />
      <ellipse cx="55" cy="91" rx="18" ry="6" fill="#FBBF24" />
      <path d="M35 92h40l4 11c0 3-11 5-24 5s-24-2-24-5l4-11z" fill="#6366F1" />
      <ellipse cx="55" cy="92" rx="20" ry="5" fill="#818CF8" />
      {/* Cup Body */}
      <path
        d="M30 28h50l-4 32c-2 12-10 19-21 19s-19-7-21-19l-4-32z"
        fill="url(#trophyGold)"
      />
      {/* Rim */}
      <ellipse cx="55" cy="28" rx="26" ry="7.5" fill="#F472B6" stroke="#FDE68A" strokeWidth="2.5" />
      <ellipse cx="55" cy="28" rx="20" ry="4.5" fill="#C084FC" />
      {/* Star */}
      <path
        d="M55 41l3.6 7.3 8.1 1.2-5.8 5.7 1.4 8-7.3-3.8-7.3 3.8 1.4-8-5.8-5.7 8.1-1.2L55 41z"
        fill="#F472B6"
        stroke="#FFFBEB"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="trophyGold" x1="30" y1="28" x2="80" y2="79" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE047" />
          <stop offset="0.6" stopColor="#FBBF24" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BookIllustration() {
  return (
    <svg width="56" height="52" viewBox="0 0 64 58" fill="none">
      {/* Book Shadow */}
      <ellipse cx="32" cy="51" rx="22" ry="4" fill="rgba(26, 28, 60, 0.22)" />
      {/* Pages bottom */}
      <path d="M12 31l22 14 20-12v7l-20 12-22-14v-7z" fill="#F8FAFC" />
      {/* Bottom Cover */}
      <path d="M10 35l24 15 22-13v4L34 56 10 41v-6z" fill="#A855F7" />
      {/* Top Cover */}
      <path d="M10 27l22-13 24 14-22 14-24-15z" fill="#EC4899" />
      <path d="M14 27l18-10.5L51 27 33 38.5 14 27z" fill="#F472B6" />
      {/* Spine */}
      <path d="M10 27v14l24 15v-6L12 36v-9z" fill="#C026D3" />
      {/* Bookmark ribbon */}
      <path d="M40 37v11l3-2.5 3 2.5V33.5l-6 3.5z" fill="#FDE047" />
    </svg>
  );
}

export function ScienceCardIllustration() {
  return (
    <svg width="100%" height="84" viewBox="0 0 140 90" fill="none">
      {/* Stars */}
      <circle cx="18" cy="14" r="2" fill="#F59E0B" />
      <circle cx="118" cy="16" r="2.5" fill="#F43F5E" />
      <path d="M126 42l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="#FBBF24" />
      {/* Planet */}
      <circle cx="24" cy="36" r="10" fill="#FB923C" />
      <ellipse cx="24" cy="36" rx="16" ry="4.5" transform="rotate(-22 24 36)" stroke="#FDE047" strokeWidth="2.5" fill="none" />
      {/* Alarm Clock */}
      <circle cx="42" cy="68" r="15" fill="#1E293B" />
      <circle cx="42" cy="68" r="11.5" fill="#FFFFFF" />
      <circle cx="31" cy="55" r="4" fill="#F59E0B" />
      <circle cx="53" cy="55" r="4" fill="#F59E0B" />
      <line x1="42" y1="68" x2="42" y2="61" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
      <line x1="42" y1="68" x2="47" y2="71" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
      {/* Rocket */}
      <g transform="translate(82, 16) rotate(28)">
        <path d="M16 0c6 8 9 18 9 28H7c0-10 3-20 9-28z" fill="#F43F5E" />
        <path d="M16 0c3 5 5 11 6 17H10c1-6 3-12 6-17z" fill="#FB7185" />
        <circle cx="16" cy="17" r="4.5" fill="#BAE6FD" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M7 22l-6 8h6v-8z" fill="#3B82F6" />
        <path d="M25 22l6 8h-6v-8z" fill="#3B82F6" />
        <path d="M12 28h8l-4 10-4-10z" fill="#FBBF24" />
      </g>
    </svg>
  );
}

export function SchoolCardIllustration() {
  return (
    <svg width="100%" height="66" viewBox="0 0 140 70" fill="none">
      {/* Orange planet bottom left */}
      <circle cx="32" cy="54" r="16" fill="#F97316" />
      <ellipse cx="32" cy="54" rx="24" ry="6" transform="rotate(-14 32 54)" stroke="#FDE047" strokeWidth="2.5" fill="none" />
      {/* Yellow moon / planet */}
      <circle cx="116" cy="24" r="11" fill="#FBBF24" />
      {/* Small rocket */}
      <g transform="translate(88, 30) rotate(-25)">
        <path d="M10 0c4 6 6 12 6 18H4c0-6 2-12 6-18z" fill="#FFFFFF" />
        <circle cx="10" cy="10" r="2.5" fill="#38BDF8" />
        <path d="M4 14l-4 5h4v-5zM16 14l4 5h-4v-5z" fill="#EF4444" />
      </g>
      <circle cx="14" cy="16" r="2" fill="#FFFFFF" opacity="0.8" />
      <circle cx="130" cy="54" r="2.5" fill="#BAE6FD" />
    </svg>
  );
}


export function BillingIllustration() {
  return (
    <svg
      width="92"
      height="96"
      viewBox="0 0 110 112"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 16px rgba(34, 36, 58, 0.25))' }}
    >
      {/* Sparkles */}
      <path d="M18 22l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="#FDE68A" />
      <circle cx="94" cy="24" r="2.5" fill="#FFFFFF" opacity="0.85" />
      <circle cx="14" cy="72" r="2" fill="#F9A8D4" />

      {/* Receipt / Invoice Card */}
      <rect x="24" y="18" width="54" height="72" rx="12" fill="#FFFFFF" />
      <rect x="24" y="18" width="54" height="18" rx="10" fill="#6366F1" />
      <circle cx="35" cy="27" r="3" fill="#FDE047" />
      <rect x="42" y="25" width="24" height="4" rx="2" fill="rgba(255,255,255,0.75)" />
      <rect x="32" y="45" width="38" height="5" rx="2.5" fill="#E5E7EB" />
      <rect x="32" y="55" width="28" height="5" rx="2.5" fill="#E5E7EB" />
      <rect x="32" y="65" width="34" height="5" rx="2.5" fill="#C7D2FE" />

      {/* 3D Gold Coin Stack */}
      <ellipse cx="76" cy="84" rx="18" ry="6" fill="#D97706" />
      <path d="M58 76v8c0 3.3 8 6 18 6s18-2.7 18-6v-8H58z" fill="#F59E0B" />
      <ellipse cx="76" cy="76" rx="18" ry="6" fill="#FBBF24" />
      <path d="M58 67v8c0 3.3 8 6 18 6s18-2.7 18-6v-8H58z" fill="#F59E0B" />
      <ellipse cx="76" cy="67" rx="18" ry="6" fill="#FDE047" />

      {/* Pink / Gold Star Badge */}
      <circle cx="76" cy="67" r="4.5" fill="#F472B6" />
    </svg>
  );
}

export function HistoryIllustration() {
  return (
    <svg
      width="94"
      height="98"
      viewBox="0 0 110 112"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 16px rgba(34, 36, 58, 0.25))' }}
    >
      {/* Sparkles */}
      <path d="M20 20l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="#FDE68A" />
      <circle cx="92" cy="22" r="2.5" fill="#F9A8D4" />
      <circle cx="16" cy="76" r="2" fill="#FFFFFF" opacity="0.75" />

      {/* Back Folder / Ledger */}
      <rect x="22" y="24" width="56" height="66" rx="13" fill="#4F46E5" />
      <rect x="28" y="18" width="24" height="12" rx="6" fill="#F472B6" />

      {/* Front Cream Ledger */}
      <rect x="26" y="30" width="56" height="62" rx="12" fill="#FFFBEB" />
      <rect x="35" y="42" width="38" height="5" rx="2.5" fill="#FDBA74" />
      <rect x="35" y="53" width="30" height="5" rx="2.5" fill="#CBD5E1" />
      <rect x="35" y="64" width="34" height="5" rx="2.5" fill="#CBD5E1" />

      {/* 3D Golden Clock / History Badge */}
      <circle cx="76" cy="74" r="19" fill="#F59E0B" />
      <circle cx="76" cy="74" r="14.5" fill="#FDE047" />
      <circle cx="76" cy="74" r="11" fill="#FFFFFF" />
      <path d="M76 67v7l5 3" stroke="#EC4899" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}


export function QuotationIllustration() {
  return (
    <svg
      width="90"
      height="94"
      viewBox="0 0 110 112"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 16px rgba(34, 36, 58, 0.25))' }}
    >
      <path d="M18 22l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="#FDE68A" />
      <circle cx="94" cy="24" r="2.5" fill="#F9A8D4" />
      <circle cx="16" cy="74" r="2" fill="#FFFFFF" opacity="0.75" />

      {/* Back Sheet */}
      <rect x="26" y="16" width="54" height="72" rx="12" fill="#C7D2FE" />
      {/* Front Quote Sheet */}
      <rect x="20" y="22" width="54" height="72" rx="12" fill="#FFFFFF" />
      <rect x="28" y="32" width="26" height="6" rx="3" fill="#8489F5" />
      <rect x="28" y="44" width="38" height="4.5" rx="2.2" fill="#E5E7EB" />
      <rect x="28" y="53" width="32" height="4.5" rx="2.2" fill="#E5E7EB" />
      <rect x="28" y="62" width="36" height="4.5" rx="2.2" fill="#E5E7EB" />

      {/* Golden Seal */}
      <circle cx="74" cy="74" r="16" fill="#F59E0B" />
      <circle cx="74" cy="74" r="11.5" fill="#FDE047" />
      <path
        d="M69 74l3.5 3.5 6.5-7"
        stroke="#78350F"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function UsersIllustration() {
  return (
    <svg
      width="92"
      height="96"
      viewBox="0 0 110 112"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 16px rgba(34, 36, 58, 0.25))' }}
    >
      <path d="M20 20l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="#FDE68A" />
      <circle cx="92" cy="22" r="2.5" fill="#F9A8D4" />

      {/* Secondary User Card */}
      <circle cx="72" cy="40" r="13" fill="#FDE68A" />
      <path d="M54 78c2-11 9-16 18-16s16 5 18 16" fill="#F472B6" />

      {/* Primary User Card */}
      <circle cx="44" cy="44" r="16" fill="#FFFFFF" />
      <circle cx="44" cy="42" r="7" fill="#6366F1" />
      <path d="M22 86c2.5-13 11-19 22-19s19.5 6 22 19" fill="#FBBF24" />

      {/* Shield Badge */}
      <circle cx="78" cy="78" r="13" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
      <path
        d="M73.5 78l3 3 6-6"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SettingsIllustration() {
  return (
    <svg
      width="92"
      height="96"
      viewBox="0 0 110 112"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 16px rgba(34, 36, 58, 0.25))' }}
    >
      <path d="M20 22l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="#FDE68A" />
      <circle cx="92" cy="24" r="2.5" fill="#FFFFFF" opacity="0.8" />

      {/* Outer Gear */}
      <circle cx="54" cy="56" r="26" fill="#FFFFFF" />
      <circle cx="54" cy="56" r="18" fill="#FBBF24" />
      <circle cx="54" cy="56" r="9" fill="#6366F1" />

      {/* Color Swatch Pill */}
      <rect x="64" y="64" width="28" height="28" rx="9" fill="#F472B6" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="78" cy="78" r="5" fill="#FDE047" />
    </svg>
  );
}


export function ProductsIllustration() {
  return (
    <svg
      width="92"
      height="96"
      viewBox="0 0 110 112"
      fill="none"
      style={{ filter: 'drop-shadow(0 10px 16px rgba(34, 36, 58, 0.25))' }}
    >
      <path d="M18 22l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="#FDE68A" />
      <circle cx="92" cy="24" r="2.5" fill="#F9A8D4" />

      {/* 3D Product Box */}
      <polygon points="54,20 86,36 86,74 54,90 22,74 22,36" fill="#6366F1" />
      <polygon points="54,20 86,36 54,52 22,36" fill="#A5B4FC" />
      <polygon points="54,52 86,36 86,74 54,90" fill="#4F46E5" />

      {/* Price Tag */}
      <g transform="translate(56, 52) rotate(-14)">
        <rect x="0" y="0" width="38" height="24" rx="7" fill="#FDE047" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="9" cy="12" r="3" fill="#EC4899" />
        <rect x="16" y="9" width="15" height="6" rx="3" fill="#78350F" />
      </g>
    </svg>
  );
}
