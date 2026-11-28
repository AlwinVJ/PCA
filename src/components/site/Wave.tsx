export function Wave({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 30 C 240 0, 480 60, 720 30 S 1200 0, 1440 30 V0 H0 Z" fill="currentColor" />
    </svg>
  );
}

export function FlowLines({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 400" fill="none" className={className} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M-50 ${260 + i * 18} C 150 ${180 + i * 22}, 350 ${340 - i * 10}, 550 ${230 + i * 14} S 820 ${150 + i * 20}, 900 ${200 + i * 16}`}
          stroke="currentColor"
          strokeWidth="1"
          opacity={0.5 - i * 0.08}
        />
      ))}
    </svg>
  );
}
