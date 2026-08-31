export default function SeverityBadge({ severity, size = 'md' }) {
  const colors = {
    CRITICAL: 'bg-red-500/20 text-red-400 border-red-500/30',
    HIGH: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    MEDIUM: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    LOW: 'bg-green-500/20 text-green-400 border-green-500/30'
  };
  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2'
  };
  return (
    <span className={`inline-flex items-center gap-1.5 font-semibold rounded-full border ${colors[severity] || colors.MEDIUM} ${sizes[size]} ${severity === 'CRITICAL' ? 'animate-pulse' : ''}`}>
      <span className={`w-2 h-2 rounded-full ${severity === 'CRITICAL' ? 'bg-red-500' : severity === 'HIGH' ? 'bg-orange-500' : severity === 'MEDIUM' ? 'bg-yellow-500' : 'bg-green-500'}`} />
      {severity}
    </span>
  );
}
