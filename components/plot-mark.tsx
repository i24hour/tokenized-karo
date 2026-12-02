export function PlotMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="14" height="14" fill="currentColor" />
      <rect x="18" width="14" height="14" fill="var(--brass)" />
      <rect y="18" width="14" height="14" fill="var(--brass)" />
      <rect x="18" y="18" width="14" height="14" fill="var(--stamp)" />
    </svg>
  );
}
