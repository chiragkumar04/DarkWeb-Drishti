import { Shield, LayoutDashboard, Scan, Bell, Radio, Zap } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'scanner', label: 'Breach Scanner', icon: Scan },
  { id: 'alerts', label: 'Alerts', icon: Bell },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="w-64 flex flex-col h-full" style={{ background: 'linear-gradient(180deg, #0A0F2E 0%, #060A1F 100%)' }}>
      {/* Logo */}
      <div className="p-6 border-b border-gray-800/50">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
              <Shield className="w-6 h-6 text-amber-500" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900" />
          </div>
          <div>
            <h1 className="text-lg font-bold font-display text-amber-500 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Drishti
            </h1>
            <p className="text-[10px] text-gray-500 -mt-0.5">डार्कवेब दृष्टि</p>
          </div>
        </div>
        <p className="text-[9px] text-gray-600 mt-2 italic leading-relaxed">
          "दृष्टि जो अंधेरे में भी देखे"
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`nav-item w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'active bg-amber-500/10 text-amber-500 border-l-[3px] border-amber-500'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5 border-l-[3px] border-transparent'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-amber-500' : ''}`} />
              <span className={isActive ? 'nav-text text-amber-500' : ''}>{item.label}</span>
              {item.id === 'scanner' && (
                <span className="ml-auto w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Threat Level */}
      <div className="px-4 py-3">
        <div className="glass-card p-3 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <Radio className="w-3.5 h-3.5 text-red-400" />
            <span className="text-[10px] font-semibold text-red-400 uppercase tracking-wider">Threat Level</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 rounded-full bg-gray-800 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500" style={{ width: '75%' }} />
            </div>
            <span className="text-xs font-bold text-orange-400">HIGH</span>
          </div>
        </div>
      </div>

      {/* Sarvam AI Badge */}
      <div className="p-4 border-t border-gray-800/50">
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
          <Zap className="w-4 h-4 text-blue-400" />
          <div>
            <p className="text-[10px] font-semibold text-blue-400">Powered by</p>
            <p className="text-xs font-bold text-gray-200">Sarvam AI</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
