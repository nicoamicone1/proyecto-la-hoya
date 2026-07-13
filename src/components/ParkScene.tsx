// Ilustración vectorial del cerro y el parque — placeholder de arte hasta
// contar con renders y fotografía real de obra.
export default function ParkScene({
  variant = "manana",
  className = "",
}: {
  variant?: "hoy" | "manana";
  className?: string;
}) {
  const manana = variant === "manana";
  return (
    <svg
      viewBox="0 0 800 450"
      className={className}
      role="img"
      aria-label={
        manana
          ? "Ilustración del ecoparque La Hoya terminado"
          : "Ilustración del estado actual del predio"
      }
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`cielo-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={manana ? "#dcebf5" : "#e3e3da"} />
          <stop offset="100%" stopColor={manana ? "#f4f0e4" : "#ece9dc"} />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill={`url(#cielo-${variant})`} />
      {/* sol */}
      <circle cx="650" cy="90" r="38" fill={manana ? "#f2c46d" : "#ddd3b4"} />
      {/* cerros de fondo */}
      <path
        d="M0 260 Q 150 140 320 230 T 620 210 T 800 250 L 800 450 L 0 450 Z"
        fill={manana ? "#9bba90" : "#b3b6a3"}
      />
      <path
        d="M0 310 Q 200 210 420 290 T 800 300 L 800 450 L 0 450 Z"
        fill={manana ? "#729c66" : "#a3a48d"}
      />
      {/* la hoya — la cuenca */}
      <path
        d="M0 380 Q 250 300 400 360 T 800 370 L 800 450 L 0 450 Z"
        fill={manana ? "#548049" : "#96947a"}
      />
      {manana ? (
        <g>
          {/* sendero */}
          <path
            d="M80 450 Q 250 390 430 405 T 760 380"
            fill="none"
            stroke="#e8e0cb"
            strokeWidth="14"
            strokeLinecap="round"
          />
          {/* árboles */}
          {[
            [140, 372, 26],
            [230, 352, 20],
            [520, 366, 30],
            [640, 348, 22],
            [720, 372, 26],
            [340, 340, 18],
          ].map(([x, y, r], i) => (
            <g key={i}>
              <rect x={x - 3} y={y} width="6" height={r} fill="#5b4632" />
              <circle cx={x} cy={y - r * 0.5} r={r} fill="#33512d" />
              <circle cx={x - r * 0.55} cy={y - r * 0.2} r={r * 0.65} fill="#406637" />
              <circle cx={x + r * 0.55} cy={y - r * 0.25} r={r * 0.6} fill="#406637" />
            </g>
          ))}
          {/* anfiteatro */}
          <g>
            <path d="M395 322 A 55 22 0 0 0 505 322 L 493 300 A 43 16 0 0 1 407 300 Z" fill="#d8cba9" />
            <path d="M407 300 A 43 16 0 0 0 493 300 L 483 282 A 33 12 0 0 1 417 282 Z" fill="#e8e0cb" />
          </g>
          {/* personas */}
          {[
            [300, 408],
            [316, 412],
            [560, 396],
            [450, 322],
          ].map(([x, y], i) => (
            <g key={`p${i}`}>
              <circle cx={x} cy={y - 14} r="5" fill="#853520" />
              <rect x={x - 4} y={y - 9} width="8" height="14" rx="4" fill={i % 2 ? "#c85424" : "#2b4227"} />
            </g>
          ))}
        </g>
      ) : (
        <g opacity="0.9">
          {/* pastizal seco y huellas */}
          <path
            d="M100 450 Q 300 400 520 420 T 800 400"
            fill="none"
            stroke="#8a8768"
            strokeWidth="10"
            strokeDasharray="18 14"
            strokeLinecap="round"
          />
          {[
            [180, 380],
            [420, 360],
            [610, 385],
          ].map(([x, y], i) => (
            <g key={i} stroke="#7c7a5e" strokeWidth="4" strokeLinecap="round">
              <path d={`M${x} ${y} l0 -22`} />
              <path d={`M${x} ${y - 12} l-9 -9`} />
              <path d={`M${x} ${y - 14} l8 -10`} />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
