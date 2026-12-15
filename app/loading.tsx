// Shown while a route streams in.
export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="fixed inset-0 z-[90] grid place-items-center bg-bg">
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-px w-40 overflow-hidden bg-line">
          <span className="absolute inset-y-0 w-1/3 animate-[loading_1.1s_ease-in-out_infinite] bg-accent" />
        </div>
        <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Loading</p>
      </div>
    </div>
  );
}
