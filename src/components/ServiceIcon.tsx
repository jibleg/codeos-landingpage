type Props = { name: "desktop" | "web" | "mobile"; className?: string };

export function ServiceIcon({ name, className = "h-6 w-6" }: Props) {
  if (name === "desktop") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2.5" y="3.5" width="19" height="13" rx="2" />
        <path d="M2.5 13h19" />
        <path d="M9 20.5h6M12 16.5v4" />
      </svg>
    );
  }
  if (name === "web") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2.5" y="3.5" width="19" height="17" rx="2" />
        <path d="M2.5 8.5h19" />
        <circle cx="5.5" cy="6" r="0.6" fill="currentColor" />
        <circle cx="7.8" cy="6" r="0.6" fill="currentColor" />
        <circle cx="10.1" cy="6" r="0.6" fill="currentColor" />
        <path d="M6 12.5h6M6 15.5h9M6 18h4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 5.5h3" />
      <circle cx="12" cy="18.5" r="0.8" fill="currentColor" />
    </svg>
  );
}
