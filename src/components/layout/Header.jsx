import { Shield, Radio, Wifi } from 'lucide-react';

const pageTitles = {
  dashboard: { title: 'Threat Dashboard', subtitle: 'Real-time dark web threat landscape' },
  scanner: { title: 'Breach Scanner', subtitle: 'Analyze leaked data with Sarvam AI' },
  alerts: { title: 'Alert Generator', subtitle: 'Multilingual threat notifications' },
};

export default function Header({ activePage }) {
  const page = pageTitles[activePage] || pageTitles.dashboard;

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-gray-800/50 bg-gray-950/80 backdrop-blur-xl">
      <div>
        <h1 className="text-xl font-bold font-display tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
          {page.title}
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">{page.subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        {/* API Status */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20">
          <Wifi className="w-3.5 h-3.5 text-green-400" />
          <span className="text-xs font-medium text-green-400">API Connected</span>
        </div>

        {/* Live indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20">
          <div className="relative flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <div className="absolute w-2 h-2 rounded-full bg-red-500 animate-ping" />
          </div>
          <span className="text-xs font-semibold text-red-400">LIVE</span>
          <span className="text-xs text-gray-400">Threat Monitor Active</span>
        </div>

        {/* Shield logo */}
        <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
          <Shield className="w-5 h-5 text-amber-500" />
        </div>
      </div>
    </header>
  );
}
