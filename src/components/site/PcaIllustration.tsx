// Deterministic point cloud stretched along a 30° axis, with PC1, PC2 and projections onto PC1.
const angle = (-30 * Math.PI) / 180;
const ux = Math.cos(angle),
  uy = Math.sin(angle);
const vx = -uy,
  vy = ux;
const cx = 250,
  cy = 250;
const raw: [number, number][] = [
  [-150, 18],
  [-128, -22],
  [-110, 30],
  [-96, -8],
  [-80, 26],
  [-70, -30],
  [-55, 10],
  [-42, -18],
  [-30, 34],
  [-18, -4],
  [-6, 22],
  [6, -26],
  [18, 8],
  [30, -14],
  [42, 28],
  [55, -6],
  [68, 20],
  [80, -28],
  [94, 12],
  [108, -16],
  [122, 24],
  [140, -10],
  [-140, -5],
  [160, 6],
];
const pts = raw.map(([a, b]) => ({
  x: cx + a * ux + b * vx,
  y: cy + a * uy + b * vy,
  px: cx + a * ux,
  py: cy + a * uy,
}));

export function PcaIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 500 500"
      className={className}
      role="img"
      aria-label="Data points with first and second principal component directions and projections onto the first component"
    >
      <ellipse
        cx={cx}
        cy={cy}
        rx="200"
        ry="62"
        transform={`rotate(-30 ${cx} ${cy})`}
        className="fill-pale/40"
      />
      <line x1="40" y1={cy} x2="460" y2={cy} className="stroke-deep/25" strokeWidth="1" />
      <line x1={cx} y1="40" x2={cx} y2="460" className="stroke-deep/25" strokeWidth="1" />
      <text x="452" y={cy + 18} className="fill-deep/50 font-mono text-[11px]">
        x₁
      </text>
      <text x={cx + 8} y="50" className="fill-deep/50 font-mono text-[11px]">
        x₂
      </text>
      {pts.map((p, i) => (
        <line
          key={`p${i}`}
          x1={p.x}
          y1={p.y}
          x2={p.px}
          y2={p.py}
          className="stroke-highlight/50"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
      ))}
      <line
        x1={cx - 215 * ux}
        y1={cy - 215 * uy}
        x2={cx + 215 * ux}
        y2={cy + 215 * uy}
        className="stroke-interactive"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1={cx - 90 * vx}
        y1={cy - 90 * vy}
        x2={cx + 90 * vx}
        y2={cy + 90 * vy}
        className="stroke-highlight"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {pts.map((p, i) => (
        <circle key={`q${i}`} cx={p.px} cy={p.py} r="2.6" className="fill-interactive" />
      ))}
      {pts.map((p, i) => (
        <circle key={`d${i}`} cx={p.x} cy={p.y} r="4.5" className="fill-deep" />
      ))}
      <path
        d={`M ${cx + 22 * ux} ${cy + 22 * uy} l ${14 * vx} ${14 * vy} l ${-14 * ux} ${-14 * uy}`}
        className="fill-none stroke-deep/50"
        strokeWidth="1"
      />
      <text
        x={cx + 222 * ux - 10}
        y={cy + 222 * uy - 10}
        className="fill-interactive font-mono text-[13px] font-medium"
      >
        PC₁
      </text>
      <text
        x={cx + 96 * vx - 6}
        y={cy + 96 * vy + 16}
        className="fill-highlight font-mono text-[13px] font-medium"
      >
        PC₂
      </text>
    </svg>
  );
}
