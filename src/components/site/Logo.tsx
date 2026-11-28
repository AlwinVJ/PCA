export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="15" className="fill-deep" />
      <ellipse
        cx="16"
        cy="16"
        rx="11"
        ry="4.5"
        transform="rotate(-30 16 16)"
        className="fill-none stroke-pale"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <line
        x1="6"
        y1="21.8"
        x2="26"
        y2="10.2"
        className="stroke-interactive"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="13.5"
        y1="11.7"
        x2="18.5"
        y2="20.3"
        className="stroke-highlight"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="1.8" className="fill-pale" />
    </svg>
  );
}
