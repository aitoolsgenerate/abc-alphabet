import React from 'react';

interface AlphabetArtProps {
  letter: string;
  className?: string;
}

/**
 * Hand-crafted cartoon SVG illustrations for all 26 English letters (A–Z).
 * Zero external image dependencies, razor sharp at every screen size.
 */
export const AlphabetArt: React.FC<AlphabetArtProps> = ({ letter, className = 'w-24 h-24' }) => {
  const ch = letter.toUpperCase();

  const renderGraphic = () => {
    switch (ch) {
      case 'A': // Apple
        return (
          <>
            <path d="M50 22 Q54 10 62 12" stroke="#78350F" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M52 20 Q68 8 74 22 Q60 28 52 20 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
            <path d="M50 28 C34 18 14 34 18 58 C21 78 36 88 50 82 C64 88 79 78 82 58 C86 34 66 18 50 28 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
            <ellipse cx="34" cy="44" rx="7" ry="12" transform="rotate(-22 34 44)" fill="#FCA5A5" opacity="0.65" />
            <circle cx="40" cy="54" r="3.2" fill="#1E293B" />
            <circle cx="60" cy="54" r="3.2" fill="#1E293B" />
            <circle cx="41" cy="52.8" r="1.1" fill="#FFFFFF" />
            <circle cx="61" cy="52.8" r="1.1" fill="#FFFFFF" />
            <path d="M43 62 Q50 69 57 62" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round" fill="none" />
          </>
        );
      case 'B': // Ball
        return (
          <>
            <circle cx="50" cy="50" r="36" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3.5" />
            <path d="M50 14 A36 36 0 0 1 83 36 L50 50 Z" fill="#EF4444" />
            <path d="M83 36 A36 36 0 0 1 72 78 L50 50 Z" fill="#FACC15" />
            <path d="M72 78 A36 36 0 0 1 28 78 L50 50 Z" fill="#22C55E" />
            <path d="M28 78 A36 36 0 0 1 17 36 L50 50 Z" fill="#3B82F6" />
            <path d="M17 36 A36 36 0 0 1 50 14 L50 50 Z" fill="#A855F7" />
            <circle cx="50" cy="50" r="11" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
            <circle cx="50" cy="50" r="36" fill="none" stroke="#1E3A8A" strokeWidth="3" />
            <ellipse cx="36" cy="30" rx="10" ry="5" transform="rotate(-30 36 30)" fill="#FFFFFF" opacity="0.45" />
          </>
        );
      case 'C': // Cat
        return (
          <>
            <path d="M24 38 L18 14 L42 28 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
            <path d="M76 38 L82 14 L58 28 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
            <path d="M26 33 L23 21 L36 28 Z" fill="#FBCFE8" />
            <path d="M74 33 L77 21 L64 28 Z" fill="#FBCFE8" />
            <ellipse cx="50" cy="56" rx="33" ry="29" fill="#FB923C" stroke="#C2410C" strokeWidth="3" />
            <path d="M44 28 L44 37 M50 27 L50 38 M56 28 L56 37" stroke="#C2410C" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="37" cy="52" rx="4.5" ry="5.5" fill="#1E293B" />
            <ellipse cx="63" cy="52" rx="4.5" ry="5.5" fill="#1E293B" />
            <circle cx="38.5" cy="50" r="1.6" fill="#FFFFFF" />
            <circle cx="64.5" cy="50" r="1.6" fill="#FFFFFF" />
            <path d="M45 60 L55 60 L50 66 Z" fill="#EC4899" />
            <path d="M40 68 Q45 73 50 66 Q55 73 60 68" stroke="#7C2D12" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            <path d="M12 58 L28 60 M12 65 L28 64 M88 58 L72 60 M88 65 L72 64" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );
      case 'D': // Dog
        return (
          <>
            <ellipse cx="20" cy="52" rx="11" ry="22" transform="rotate(18 20 52)" fill="#78350F" stroke="#451A03" strokeWidth="3" />
            <ellipse cx="80" cy="52" rx="11" ry="22" transform="rotate(-18 80 52)" fill="#78350F" stroke="#451A03" strokeWidth="3" />
            <circle cx="50" cy="50" r="30" fill="#D97706" stroke="#78350F" strokeWidth="3" />
            <ellipse cx="50" cy="64" rx="18" ry="13" fill="#FEF3C7" />
            <circle cx="38" cy="45" r="4.2" fill="#1E293B" />
            <circle cx="62" cy="45" r="4.2" fill="#1E293B" />
            <circle cx="39.2" cy="43.5" r="1.5" fill="#FFFFFF" />
            <circle cx="63.2" cy="43.5" r="1.5" fill="#FFFFFF" />
            <ellipse cx="50" cy="58" rx="6.5" ry="4.5" fill="#1E293B" />
            <path d="M43 66 Q50 72 57 66" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M46 69 Q50 82 54 69 Z" fill="#F43F5E" stroke="#BE123C" strokeWidth="1.5" />
          </>
        );
      case 'E': // Elephant
        return (
          <>
            <ellipse cx="20" cy="48" rx="16" ry="21" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3" />
            <ellipse cx="80" cy="48" rx="16" ry="21" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3" />
            <ellipse cx="20" cy="49" rx="10" ry="14" fill="#FBCFE8" />
            <ellipse cx="80" cy="49" rx="10" ry="14" fill="#FBCFE8" />
            <circle cx="50" cy="47" r="27" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="3" />
            <path d="M43 56 Q50 56 57 56 Q59 76 67 78 Q73 79 72 86 Q60 92 48 80 Q41 72 43 56 Z" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="38" cy="42" r="4" fill="#1E293B" />
            <circle cx="62" cy="42" r="4" fill="#1E293B" />
            <circle cx="39.2" cy="40.6" r="1.4" fill="#FFFFFF" />
            <circle cx="63.2" cy="40.6" r="1.4" fill="#FFFFFF" />
            <path d="M32 60 Q28 65 36 66" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            <path d="M47 64 L54 64 M48 70 L55 70" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          </>
        );
      case 'F': // Fish
        return (
          <>
            <path d="M72 50 L92 32 L88 50 L92 68 Z" fill="#F97316" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
            <path d="M40 28 Q52 10 64 30 Z" fill="#FACC15" stroke="#C2410C" strokeWidth="2.5" strokeLinejoin="round" />
            <ellipse cx="46" cy="50" rx="31" ry="22" fill="#06B6D4" stroke="#0E7490" strokeWidth="3" />
            <path d="M42 29 Q50 50 42 71" stroke="#FACC15" strokeWidth="4" fill="none" />
            <path d="M56 32 Q63 50 56 68" stroke="#F97316" strokeWidth="4" fill="none" />
            <circle cx="29" cy="46" r="6" fill="#FFFFFF" stroke="#0E7490" strokeWidth="2" />
            <circle cx="27.5" cy="46" r="3" fill="#1E293B" />
            <circle cx="26.5" cy="44.5" r="1.1" fill="#FFFFFF" />
            <path d="M18 54 Q23 58 28 55" stroke="#0E7490" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="14" cy="30" r="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <circle cx="10" cy="20" r="2.6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          </>
        );
      case 'G': // Grapes
        return (
          <>
            <path d="M50 22 Q54 10 64 14" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M50 20 Q34 10 28 24 Q42 28 50 20 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
            {[
              [34, 34], [50, 34], [66, 34],
              [28, 49], [43, 49], [57, 49], [72, 49],
              [35, 64], [50, 64], [65, 64],
              [43, 78], [57, 78],
              [50, 88],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="10.5" fill="#9333EA" stroke="#6B21A8" strokeWidth="2.2" />
                <circle cx={cx - 3} cy={cy - 3} r="2.8" fill="#E9D5FF" opacity="0.7" />
              </g>
            ))}
          </>
        );
      case 'H': // Horse
        return (
          <>
            <path d="M36 22 L28 10 L44 18 Z" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
            <path d="M62 22 L68 10 L54 18 Z" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
            <path d="M26 26 Q18 46 28 70 Q34 50 38 30 Z" fill="#451A03" />
            <path d="M38 22 C38 18 60 18 64 28 L72 62 C74 78 62 86 48 84 C34 82 28 70 32 56 Z" fill="#D97706" stroke="#78350F" strokeWidth="3" strokeLinejoin="round" />
            <ellipse cx="52" cy="70" rx="18" ry="13" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
            <circle cx="44" cy="44" r="4" fill="#1E293B" />
            <circle cx="45" cy="42.5" r="1.3" fill="#FFFFFF" />
            <circle cx="45" cy="68" r="2.6" fill="#78350F" />
            <circle cx="59" cy="68" r="2.6" fill="#78350F" />
            <path d="M44 76 Q52 80 60 76" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'I': // Ice Cream
        return (
          <>
            <path d="M32 52 L68 52 L50 92 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
            <path d="M39 62 L61 62 M43 72 L57 72 M46 82 L54 82" stroke="#B45309" strokeWidth="2" />
            <circle cx="38" cy="44" r="16" fill="#F472B6" stroke="#BE185D" strokeWidth="2.8" />
            <circle cx="62" cy="44" r="16" fill="#7DD3FC" stroke="#0369A1" strokeWidth="2.8" />
            <circle cx="50" cy="30" r="17" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.8" />
            <circle cx="50" cy="14" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <path d="M52 10 Q58 4 62 7" stroke="#15803D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="42" cy="28" r="2" fill="#EC4899" />
            <circle cx="58" cy="26" r="2" fill="#3B82F6" />
            <circle cx="50" cy="36" r="2" fill="#22C55E" />
          </>
        );
      case 'J': // Jug
        return (
          <>
            <path d="M68 40 C88 40 88 70 66 70" stroke="#1D4ED8" strokeWidth="8" fill="none" strokeLinecap="round" />
            <path d="M68 40 C88 40 88 70 66 70" stroke="#60A5FA" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M32 24 L62 24 L56 34 C72 44 74 72 60 84 L30 84 C16 72 18 44 34 34 L24 28 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" strokeLinejoin="round" />
            <path d="M27 58 Q45 50 63 58 C65 68 61 77 56 81 L34 81 C29 77 25 68 27 58 Z" fill="#7DD3FC" opacity="0.85" />
            <ellipse cx="45" cy="24" rx="15" ry="5" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2.5" />
            <ellipse cx="32" cy="54" rx="5" ry="12" fill="#FFFFFF" opacity="0.45" />
          </>
        );
      case 'K': // Kite
        return (
          <>
            <path d="M50 74 Q36 82 54 89 Q68 94 58 98" stroke="#F59E0B" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M50 10 L78 42 L50 76 L22 42 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
            <path d="M50 10 L78 42 L50 42 Z" fill="#EF4444" />
            <path d="M50 10 L22 42 L50 42 Z" fill="#FACC15" />
            <path d="M22 42 L50 42 L50 76 Z" fill="#3B82F6" />
            <path d="M78 42 L50 42 L50 76 Z" fill="#22C55E" />
            <path d="M50 10 L50 76 M22 42 L78 42" stroke="#1E293B" strokeWidth="2.8" />
            <polygon points="36,80 46,84 36,88" fill="#EC4899" />
            <polygon points="58,86 68,90 58,94" fill="#A855F7" />
          </>
        );
      case 'L': // Lion
        return (
          <>
            <circle cx="50" cy="50" r="36" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <circle
                key={deg}
                cx={50 + Math.cos((deg * Math.PI) / 180) * 30}
                cy={50 + Math.sin((deg * Math.PI) / 180) * 30}
                r="11"
                fill="#EA580C"
              />
            ))}
            <circle cx="32" cy="30" r="9" fill="#FBBF24" stroke="#9A3412" strokeWidth="2.5" />
            <circle cx="68" cy="30" r="9" fill="#FBBF24" stroke="#9A3412" strokeWidth="2.5" />
            <circle cx="50" cy="52" r="24" fill="#FBBF24" stroke="#B45309" strokeWidth="2.8" />
            <circle cx="41" cy="48" r="3.8" fill="#1E293B" />
            <circle cx="59" cy="48" r="3.8" fill="#1E293B" />
            <circle cx="42" cy="46.5" r="1.2" fill="#FFFFFF" />
            <circle cx="60" cy="46.5" r="1.2" fill="#FFFFFF" />
            <ellipse cx="50" cy="62" rx="11" ry="8" fill="#FEF3C7" />
            <path d="M45 57 L55 57 L50 63 Z" fill="#78350F" />
            <path d="M42 66 Q46 70 50 63 Q54 70 58 66" stroke="#78350F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </>
        );
      case 'M': // Monkey
        return (
          <>
            <circle cx="18" cy="46" r="12" fill="#92400E" stroke="#451A03" strokeWidth="2.8" />
            <circle cx="18" cy="46" r="7" fill="#FDE68A" />
            <circle cx="82" cy="46" r="12" fill="#92400E" stroke="#451A03" strokeWidth="2.8" />
            <circle cx="82" cy="46" r="7" fill="#FDE68A" />
            <circle cx="50" cy="50" r="28" fill="#92400E" stroke="#451A03" strokeWidth="3" />
            <ellipse cx="40" cy="44" rx="12" ry="13" fill="#FDE68A" />
            <ellipse cx="60" cy="44" rx="12" ry="13" fill="#FDE68A" />
            <ellipse cx="50" cy="62" rx="22" ry="15" fill="#FDE68A" />
            <circle cx="40" cy="45" r="4" fill="#1E293B" />
            <circle cx="60" cy="45" r="4" fill="#1E293B" />
            <circle cx="41.2" cy="43.5" r="1.3" fill="#FFFFFF" />
            <circle cx="61.2" cy="43.5" r="1.3" fill="#FFFFFF" />
            <circle cx="46" cy="58" r="2" fill="#78350F" />
            <circle cx="54" cy="58" r="2" fill="#78350F" />
            <path d="M38 65 Q50 76 62 65" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        );
      case 'N': // Nest
        return (
          <>
            <ellipse cx="38" cy="46" rx="10" ry="14" transform="rotate(-14 38 46)" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" />
            <ellipse cx="62" cy="46" rx="10" ry="14" transform="rotate(14 62 46)" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
            <ellipse cx="50" cy="44" rx="10" ry="14" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
            <ellipse cx="50" cy="56" rx="34" ry="10" fill="#78350F" />
            <path d="M16 56 C18 82 82 82 84 56 Z" fill="#B45309" stroke="#78350F" strokeWidth="3" />
            <path d="M22 64 Q50 72 78 64 M26 72 Q50 78 74 72 M30 58 L70 66 M70 58 L30 66" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="46" cy="39" r="2.2" fill="#FFFFFF" opacity="0.65" />
          </>
        );
      case 'O': // Orange
        return (
          <>
            <path d="M50 22 Q54 10 62 12" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M52 20 Q68 10 74 23 Q60 28 52 20 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
            <circle cx="50" cy="54" r="32" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
            <ellipse cx="36" cy="42" rx="7" ry="12" transform="rotate(-24 36 42)" fill="#FDBA74" opacity="0.6" />
            <circle cx="62" cy="60" r="2" fill="#C2410C" opacity="0.4" />
            <circle cx="68" cy="48" r="2" fill="#C2410C" opacity="0.4" />
            <circle cx="40" cy="54" r="3.4" fill="#1E293B" />
            <circle cx="60" cy="54" r="3.4" fill="#1E293B" />
            <path d="M43 63 Q50 70 57 63" stroke="#7C2D12" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          </>
        );
      case 'P': // Parrot
        return (
          <>
            <path d="M36 74 L22 92 L36 92 L46 78 Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
            <path d="M44 76 L38 94 L50 92 L54 78 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <ellipse cx="52" cy="52" rx="22" ry="28" fill="#10B981" stroke="#047857" strokeWidth="3" />
            <path d="M52 22 C74 22 76 48 64 60" fill="#22C55E" />
            <path d="M54 44 C76 48 76 74 58 76 C48 76 46 58 54 44 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.5" />
            <path d="M56 54 Q70 58 64 70" stroke="#FACC15" strokeWidth="4" fill="none" strokeLinecap="round" />
            <circle cx="42" cy="34" r="7" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
            <circle cx="40.5" cy="34" r="3.2" fill="#1E293B" />
            <path d="M32 36 C16 36 16 52 28 54 L34 46 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M36 22 Q44 10 52 22" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          </>
        );
      case 'Q': // Queen
        return (
          <>
            <path d="M18 68 L22 30 L38 48 L50 22 L62 48 L78 30 L82 68 Z" fill="#FACC15" stroke="#B45309" strokeWidth="3.2" strokeLinejoin="round" />
            <rect x="18" y="68" width="64" height="14" rx="6" fill="#EAB308" stroke="#B45309" strokeWidth="3" />
            <circle cx="22" cy="27" r="5" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
            <circle cx="50" cy="19" r="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" />
            <circle cx="78" cy="27" r="5" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
            <circle cx="34" cy="75" r="4" fill="#9333EA" />
            <circle cx="50" cy="75" r="5" fill="#EF4444" />
            <circle cx="66" cy="75" r="4" fill="#06B6D4" />
            <ellipse cx="38" cy="54" rx="4" ry="8" fill="#FEF9C3" opacity="0.7" />
          </>
        );
      case 'R': // Rabbit
        return (
          <>
            <ellipse cx="34" cy="28" rx="10" ry="22" transform="rotate(-10 34 28)" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.8" />
            <ellipse cx="66" cy="28" rx="10" ry="22" transform="rotate(10 66 28)" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.8" />
            <ellipse cx="34" cy="29" rx="5" ry="15" transform="rotate(-10 34 29)" fill="#FBCFE8" />
            <ellipse cx="66" cy="29" rx="5" ry="15" transform="rotate(10 66 29)" fill="#FBCFE8" />
            <ellipse cx="50" cy="64" rx="28" ry="24" fill="#FFFFFF" stroke="#E11D48" strokeWidth="3" />
            <circle cx="39" cy="59" r="4" fill="#1E293B" />
            <circle cx="61" cy="59" r="4" fill="#1E293B" />
            <circle cx="40.2" cy="57.6" r="1.4" fill="#FFFFFF" />
            <circle cx="62.2" cy="57.6" r="1.4" fill="#FFFFFF" />
            <ellipse cx="29" cy="67" rx="5.5" ry="3.5" fill="#FBCFE8" />
            <ellipse cx="71" cy="67" rx="5.5" ry="3.5" fill="#FBCFE8" />
            <path d="M46 66 L54 66 L50 71 Z" fill="#F43F5E" />
            <path d="M44 74 Q50 79 56 74" stroke="#9F1239" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </>
        );
      case 'S': // Sun
        return (
          <>
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = 50 + Math.cos(rad) * 30;
              const y1 = 50 + Math.sin(rad) * 30;
              const x2 = 50 + Math.cos(rad) * 43;
              const y2 = 50 + Math.sin(rad) * 43;
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#F97316"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx="50" cy="50" r="26" fill="#FACC15" stroke="#D97706" strokeWidth="3" />
            <circle cx="40" cy="46" r="3.8" fill="#78350F" />
            <circle cx="60" cy="46" r="3.8" fill="#78350F" />
            <ellipse cx="32" cy="54" rx="4.5" ry="2.8" fill="#FB923C" opacity="0.6" />
            <ellipse cx="68" cy="54" rx="4.5" ry="2.8" fill="#FB923C" opacity="0.6" />
            <path d="M40 56 Q50 66 60 56" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        );
      case 'T': // Tiger
        return (
          <>
            <circle cx="26" cy="28" r="10" fill="#F97316" stroke="#9A3412" strokeWidth="2.8" />
            <circle cx="74" cy="28" r="10" fill="#F97316" stroke="#9A3412" strokeWidth="2.8" />
            <circle cx="50" cy="52" r="30" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
            <path d="M44 23 L50 35 L56 23 Z" fill="#1E293B" />
            <path d="M22 44 L34 46 L23 53 Z" fill="#1E293B" />
            <path d="M78 44 L66 46 L77 53 Z" fill="#1E293B" />
            <ellipse cx="50" cy="64" rx="16" ry="11" fill="#FEF3C7" />
            <circle cx="38" cy="48" r="4" fill="#1E293B" />
            <circle cx="62" cy="48" r="4" fill="#1E293B" />
            <circle cx="39" cy="46.5" r="1.3" fill="#FFFFFF" />
            <circle cx="63" cy="46.5" r="1.3" fill="#FFFFFF" />
            <path d="M45 59 L55 59 L50 64 Z" fill="#EC4899" />
            <path d="M42 68 Q46 72 50 65 Q54 72 58 68" stroke="#1E293B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'U': // Umbrella
        return (
          <>
            <path d="M50 18 L50 78 C50 88 36 88 36 78" stroke="#78350F" strokeWidth="5.5" fill="none" strokeLinecap="round" />
            <path d="M14 54 C14 28 30 18 50 18 C70 18 86 28 86 54 Q74 46 62 54 Q50 46 38 54 Q26 46 14 54 Z" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="3" strokeLinejoin="round" />
            <path d="M38 54 C38 28 44 18 50 18 C56 18 62 28 62 54 Q50 46 38 54 Z" fill="#EC4899" stroke="#5B21B6" strokeWidth="2.5" />
            <path d="M14 54 C14 28 30 18 50 18 C44 18 38 28 38 54 Q26 46 14 54 Z" fill="#FACC15" stroke="#5B21B6" strokeWidth="2.5" />
            <circle cx="50" cy="14" r="4" fill="#5B21B6" />
          </>
        );
      case 'V': // Van
        return (
          <>
            <path d="M12 36 C12 28 18 24 26 24 L62 24 C70 24 76 32 82 44 L88 50 C90 54 90 66 84 68 L16 68 C12 68 12 64 12 58 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="3" strokeLinejoin="round" />
            <rect x="20" y="32" width="18" height="16" rx="4" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.2" />
            <path d="M44 32 L62 32 L72 48 L44 48 Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="12" y="54" width="76" height="6" fill="#FACC15" />
            <circle cx="30" cy="70" r="11" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="30" cy="70" r="5" fill="#CBD5E1" />
            <circle cx="70" cy="70" r="11" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="70" cy="70" r="5" fill="#CBD5E1" />
            <circle cx="84" cy="59" r="3.5" fill="#FEF08A" />
          </>
        );
      case 'W': // Watch
        return (
          <>
            <rect x="36" y="8" width="28" height="22" rx="6" fill="#14B8A6" stroke="#0F766E" strokeWidth="3" />
            <rect x="36" y="70" width="28" height="22" rx="6" fill="#14B8A6" stroke="#0F766E" strokeWidth="3" />
            <rect x="76" y="45" width="8" height="10" rx="3" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <circle cx="50" cy="50" r="28" fill="#F59E0B" stroke="#B45309" strokeWidth="3.5" />
            <circle cx="50" cy="50" r="22" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
            <circle cx="50" cy="33" r="2" fill="#0F766E" />
            <circle cx="50" cy="67" r="2" fill="#0F766E" />
            <circle cx="33" cy="50" r="2" fill="#0F766E" />
            <circle cx="67" cy="50" r="2" fill="#0F766E" />
            <line x1="50" y1="50" x2="50" y2="37" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="50" y1="50" x2="62" y2="54" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
            <circle cx="50" cy="50" r="3.5" fill="#0F766E" />
          </>
        );
      case 'X': // Xylophone
        return (
          <>
            <rect x="10" y="64" width="80" height="8" rx="4" fill="#78350F" />
            <rect x="14" y="34" width="72" height="6" rx="3" fill="#78350F" />
            {[
              { x: 14, h: 52, c: '#EF4444' },
              { x: 27, h: 46, c: '#F97316' },
              { x: 40, h: 40, c: '#FACC15' },
              { x: 53, h: 34, c: '#22C55E' },
              { x: 66, h: 28, c: '#3B82F6' },
              { x: 79, h: 22, c: '#A855F7' },
            ].map((bar, i) => (
              <g key={i}>
                <rect x={bar.x} y={50 - bar.h / 2} width="10" height={bar.h} rx="4" fill={bar.c} stroke="#1E293B" strokeWidth="2" />
                <circle cx={bar.x + 5} cy={50 - bar.h / 2 + 6} r="1.8" fill="#FFFFFF" />
                <circle cx={bar.x + 5} cy={50 + bar.h / 2 - 6} r="1.8" fill="#FFFFFF" />
              </g>
            ))}
            <line x1="22" y1="86" x2="46" y2="70" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
            <circle cx="48" cy="69" r="5" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
          </>
        );
      case 'Y': // Yo-yo
        return (
          <>
            <path d="M50 8 Q34 20 44 38" stroke="#1E293B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <circle cx="50" cy="10" r="5" fill="none" stroke="#1E293B" strokeWidth="2.8" />
            <circle cx="50" cy="60" r="28" fill="#D946EF" stroke="#86198F" strokeWidth="3.5" />
            <circle cx="50" cy="60" r="19" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
            <path d="M50 43 L54 55 L67 55 L56 62 L60 74 L50 67 L40 74 L44 62 L33 55 L46 55 Z" fill="#EC4899" stroke="#9D174D" strokeWidth="2" strokeLinejoin="round" />
            <ellipse cx="38" cy="46" rx="6" ry="10" transform="rotate(-30 38 46)" fill="#FFFFFF" opacity="0.45" />
          </>
        );
      case 'Z': // Zebra
        return (
          <>
            <path d="M36 22 L40 12 L46 22 L52 12 L58 22 L64 14 L64 26 Z" fill="#1E293B" />
            <ellipse cx="26" cy="30" rx="8" ry="12" transform="rotate(-24 26 30)" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="74" cy="30" rx="8" ry="12" transform="rotate(24 74 30)" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="50" cy="54" rx="26" ry="30" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
            <path d="M26 42 L42 46 M74 42 L58 46 M24 54 L38 56 M76 54 L62 56 M44 26 L50 38 L56 26" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <ellipse cx="50" cy="70" rx="18" ry="12" fill="#334155" />
            <circle cx="38" cy="48" r="3.8" fill="#1E293B" />
            <circle cx="62" cy="48" r="3.8" fill="#1E293B" />
            <circle cx="39.2" cy="46.6" r="1.3" fill="#FFFFFF" />
            <circle cx="63.2" cy="46.6" r="1.3" fill="#FFFFFF" />
            <circle cx="43" cy="68" r="2.6" fill="#0F172A" />
            <circle cx="57" cy="68" r="2.6" fill="#0F172A" />
            <path d="M44 75 Q50 79 56 75" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      default:
        return <circle cx="50" cy="50" r="32" fill="#3B82F6" />;
    }
  };

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={`Illustration for letter ${ch}`}
    >
      {renderGraphic()}
    </svg>
  );
};
