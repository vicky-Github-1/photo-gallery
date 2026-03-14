export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
      <div
        className="h-11 w-11 animate-spin rounded-full border-4 border-stone-700 border-t-cyan-300"
        role="status"
        aria-label="Loading photos"
      />
      <p className="text-stone-400 font-body text-sm tracking-widest uppercase">
        Loading photos…
      </p>
    </div>
  );
}
