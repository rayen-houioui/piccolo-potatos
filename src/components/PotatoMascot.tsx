// src/components/PotatoMascot.tsx
// SVG mascot: a round, mustachioed potato in a white chef hat

export default function PotatoMascot({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mascot-float drop-shadow-2xl"
      aria-label="Piccolo Potato mascot"
    >
      {/* Chef hat */}
      <ellipse cx="60" cy="32" rx="28" ry="8" fill="#e8e0d0" />
      <rect x="40" y="14" width="40" height="20" rx="4" fill="#f5f0e8" />
      <ellipse cx="60" cy="14" rx="18" ry="10" fill="#ffffff" />
      <ellipse cx="60" cy="14" rx="14" ry="7" fill="#f5f0e8" />

      {/* Hat band - emerald green */}
      <rect x="40" y="30" width="40" height="5" rx="1" fill="#065f46" />

      {/* Potato body */}
      <ellipse cx="60" cy="78" rx="36" ry="30" fill="#c47d22" />
      <ellipse cx="60" cy="78" rx="36" ry="30" fill="url(#potatoGrad)" />

      {/* Potato skin spots */}
      <ellipse cx="38" cy="72" rx="4" ry="3" fill="#a3621a" opacity="0.5" />
      <ellipse cx="82" cy="68" rx="3" ry="2.5" fill="#a3621a" opacity="0.5" />
      <ellipse cx="70" cy="88" rx="3" ry="2" fill="#a3621a" opacity="0.4" />
      <ellipse cx="46" cy="86" rx="2.5" ry="2" fill="#a3621a" opacity="0.4" />

      {/* Eyes - white sclera */}
      <ellipse cx="50" cy="70" rx="7" ry="8" fill="white" />
      <ellipse cx="70" cy="70" rx="7" ry="8" fill="white" />

      {/* Eye pupils */}
      <ellipse cx="51" cy="71" rx="4" ry="4.5" fill="#1a0a00" />
      <ellipse cx="71" cy="71" rx="4" ry="4.5" fill="#1a0a00" />

      {/* Eye shine */}
      <ellipse cx="53" cy="69" rx="1.5" ry="1.5" fill="white" />
      <ellipse cx="73" cy="69" rx="1.5" ry="1.5" fill="white" />

      {/* Rosy cheeks */}
      <ellipse cx="40" cy="78" rx="7" ry="5" fill="#e07b54" opacity="0.35" />
      <ellipse cx="80" cy="78" rx="7" ry="5" fill="#e07b54" opacity="0.35" />

      {/* Mustache */}
      <path
        d="M47 83 Q52 80 57 83 Q60 85 63 83 Q68 80 73 83"
        stroke="#5c3510"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Mustache curl left */}
      <path
        d="M47 83 Q43 82 42 79"
        stroke="#5c3510"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Mustache curl right */}
      <path
        d="M73 83 Q77 82 78 79"
        stroke="#5c3510"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Smile */}
      <path
        d="M52 90 Q60 96 68 90"
        stroke="#5c3510"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Tiny arms */}
      <ellipse cx="24" cy="82" rx="8" ry="5" rx="5" fill="#c47d22" transform="rotate(-20 24 82)" />
      <ellipse cx="96" cy="82" rx="5" ry="8" fill="#c47d22" transform="rotate(20 96 82)" />

      {/* Cheese drip accent on hat */}
      <path d="M55 38 Q53 44 55 48 Q57 44 59 48 Q61 44 63 48 Q65 44 65 38" fill="#f59e0b" opacity="0.8" />

      {/* Gradient definitions */}
      <defs>
        <radialGradient id="potatoGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#dba044" />
          <stop offset="60%" stopColor="#c47d22" />
          <stop offset="100%" stopColor="#7f4a16" />
        </radialGradient>
      </defs>
    </svg>
  );
}
