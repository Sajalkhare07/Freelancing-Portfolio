export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-surface-dim text-primary">
      <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-electric-flow" />
      </div>
    </div>
  );
}
