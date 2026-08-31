export default function LoadingPulse({ text = 'Processing...' }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-5 h-5">
        <div className="absolute inset-0 rounded-full border-2 border-amber-500/30" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-amber-500 animate-spin" />
      </div>
      <span className="text-amber-400 text-sm font-medium animate-pulse">{text}</span>
    </div>
  );
}
