export default function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen flex items-center justify-center bg-base px-4"
    >
      <div className="flex flex-col items-center gap-5">
        <span className="w-10 h-10 rounded-full border-2 border-border border-t-brand animate-spin" />
        <span className="w-24 h-1 rounded-full bg-border animate-pulse-soft" />
        <span className="sr-only">Loading page</span>
      </div>
    </div>
  )
}