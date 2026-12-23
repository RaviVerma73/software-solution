export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          Loading NexaCore...
        </p>
      </div>
    </div>
  );
}
