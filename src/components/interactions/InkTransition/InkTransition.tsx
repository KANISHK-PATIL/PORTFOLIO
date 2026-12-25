import './InkTransition.css';

interface InkTransitionProps {
  topColor: string;
  bottomColor: string;
  variant?: 'jagged' | 'slash' | 'drip';
}

/**
 * Reversible graphic-novel ink-scratch divider between scenes.
 */
export function InkTransition({
  topColor,
  bottomColor,
  variant = 'jagged',
}: InkTransitionProps) {
  const path =
    variant === 'slash'
      ? 'M0,18 L180,38 L340,12 L520,42 L740,8 L940,36 L1160,14 L1320,40 L1440,18 L1440,80 L0,80 Z'
      : variant === 'drip'
        ? 'M0,16 Q90,20 140,34 Q180,52 210,24 Q310,18 390,42 Q430,58 470,22 Q600,14 710,36 Q780,50 830,18 Q980,14 1080,44 Q1140,56 1200,22 Q1320,16 1440,30 L1440,80 L0,80 Z'
        : 'M0,26 L75,14 L145,38 L225,18 L310,44 L390,16 L470,34 L560,12 L650,42 L735,20 L820,46 L905,14 L995,38 L1085,18 L1175,44 L1265,16 L1355,36 L1440,22 L1440,80 L0,80 Z';

  return (
    <div
      className="ink-transition"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="ink-transition__svg"
      >
        <path
          d={path}
          fill="#0B0908"
          transform="translate(0, -5)"
        />
        <path d={path} fill={bottomColor} />
      </svg>
    </div>
  );
}
