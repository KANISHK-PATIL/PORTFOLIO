interface InkedHandSvgProps {
  className?: string;
}

/**
 * Hand-inked manga/engraving hand extending from the upper-right to grip and tilt
 * the active bottle during the pouring animation.
 */
export function InkedHandSvg({ className = '' }: InkedHandSvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 340 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="hand-hatch"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(38)"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke="#0B0908" strokeWidth="1.2" />
        </pattern>
        <pattern
          id="cuff-hatch"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-28)"
        >
          <line x1="0" y1="0" x2="0" y2="5" stroke="#EFEAE0" strokeOpacity="0.22" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Drop shadow ink silhouette */}
      <path
        d="M342 26 L220 34 C194 36 168 32 146 38 C122 44 96 48 76 54 C60 59 48 70 50 82 C52 93 66 98 84 95 C92 103 106 106 122 102 C131 112 147 114 164 108 C176 116 198 115 224 106 L342 102 Z"
        fill="#0B0908"
        opacity="0.32"
        transform="translate(4, 10)"
      />

      {/* Forearm / Wrist paper skin base */}
      <path
        d="M236 32 L176 34 C150 35 124 38 100 44 C82 49 62 56 54 67 C48 76 52 87 64 90 C78 93 96 86 112 78 C108 88 114 97 128 97 C142 97 158 92 174 86 C188 94 206 95 236 90 Z"
        fill="#EFEAE0"
        stroke="#0B0908"
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Cross-hatched shading under hand & palm */}
      <path
        d="M236 66 C206 72 178 76 150 82 C134 86 114 91 96 92 C78 93 60 90 54 80 C62 92 84 95 104 90 C122 97 148 97 174 86 C192 94 214 94 236 90 Z"
        fill="url(#hand-hatch)"
        opacity="0.82"
      />

      {/* Curled gripping fingers (top/index + middle + ring + pinky) */}
      <path
        d="M114 45 C90 43 68 48 54 58 C44 65 45 77 56 81 C68 85 88 79 108 70"
        fill="#EFEAE0"
        stroke="#0B0908"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M116 58 C94 60 72 67 60 78 C52 85 57 96 70 97 C84 98 104 89 124 78"
        fill="#E2DACB"
        stroke="#0B0908"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M132 69 C110 74 88 83 78 94 C71 102 79 111 92 110 C106 109 124 98 144 86"
        fill="#E2DACB"
        stroke="#0B0908"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M150 78 C132 85 112 94 104 104 C99 110 107 117 119 115 C132 113 148 102 164 90"
        fill="#CFC4B0"
        stroke="#0B0908"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Expressive ink knuckle creases & tendons */}
      <path d="M180 44 C196 42 212 41 226 42" stroke="#0B0908" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M174 56 C192 53 210 52 224 54" stroke="#0B0908" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
      <path d="M154 46 C152 51 151 56 153 60" stroke="#0B0908" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M134 49 C132 54 132 58 134 62" stroke="#0B0908" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M96 52 C92 56 91 61 93 65" stroke="#0B0908" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M74 58 C71 62 70 66 72 70" stroke="#0B0908" strokeWidth="1.5" strokeLinecap="round" />

      {/* Thumb wrapping over bottle neck */}
      <path
        d="M170 40 C152 26 128 21 108 26 C96 29 94 40 104 45 C118 52 142 52 162 56"
        fill="#EFEAE0"
        stroke="#0B0908"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M114 31 C111 35 110 39 113 43" stroke="#0B0908" strokeWidth="1.5" strokeLinecap="round" />

      {/* Crisp black graphic-novel shirt/jacket cuff */}
      <path
        d="M230 22 L344 16 L344 106 L228 99 Z"
        fill="#0B0908"
        stroke="#0B0908"
        strokeWidth="3"
      />
      <path d="M230 22 L344 16 L344 106 L228 99 Z" fill="url(#cuff-hatch)" />
      {/* Paper cuff trim edge */}
      <path
        d="M232 24 L230 97"
        stroke="#EFEAE0"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M242 25 L240 96"
        stroke="#EFEAE0"
        strokeWidth="1.2"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      {/* Cuff button */}
      <circle cx="256" cy="78" r="5" fill="#EFEAE0" stroke="#0B0908" strokeWidth="1.8" />
    </svg>
  );
}
