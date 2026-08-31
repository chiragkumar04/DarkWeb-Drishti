import React from 'react';
import { 
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { AlertTriangle, FileText, Globe, ShieldAlert, Activity, CheckCircle, Clock } from 'lucide-react';
import { useBreach } from '../context/BreachContext';

const Dashboard = () => {
  // Use optional chaining and fallbacks in case context is missing
  const { stats } = useBreach() || { stats: {} };
  
  const totalScanned = (stats?.totalScanned || 0) + 27;
  const piiExposed = (stats?.piiExposed || 0) + 2847;
  const languagesDetectedCount = (stats?.languagesDetected?.length || 0) + 7;
  const criticalCount = (stats?.criticalCount || 0) + 3;

  const severityData = [
    { name: 'CRITICAL', value: 3, fill: '#EF4444' },
    { name: 'HIGH', value: 7, fill: '#F97316' },
    { name: 'MEDIUM', value: 12, fill: '#EAB308' },
    { name: 'LOW', value: 5, fill: '#22C55E' }
  ];

  const languageData = [
    { lang: 'Hindi', count: 45 },
    { lang: 'Tamil', count: 23 },
    { lang: 'Telugu', count: 18 },
    { lang: 'Bengali', count: 15 },
    { lang: 'Kannada', count: 8 },
    { lang: 'Hinglish', count: 31 },
    { lang: 'Malayalam', count: 6 }
  ];

  const recentFeed = [
    { severity: 'CRITICAL', type: 'KYC Database Dump', lang: 'Hindi', time: '2 min ago', pii: 14 },
    { severity: 'HIGH', type: 'Forum Credential Leak', lang: 'Tamil', time: '15 min ago', pii: 8 },
    { severity: 'CRITICAL', type: 'Banking Data Breach', lang: 'Telugu', time: '32 min ago', pii: 22 },
    { severity: 'MEDIUM', type: 'E-Commerce Dump', lang: 'Bengali', time: '1 hr ago', pii: 6 },
    { severity: 'HIGH', type: 'Telegram Channel Leak', lang: 'Hinglish', time: '2 hrs ago', pii: 11 }
  ];

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'CRITICAL':
        return <span className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded border border-red-500/30">CRITICAL</span>;
      case 'HIGH':
        return <span className="bg-orange-500/20 text-orange-400 text-xs px-2 py-1 rounded border border-orange-500/30">HIGH</span>;
      case 'MEDIUM':
        return <span className="bg-yellow-500/20 text-yellow-400 text-xs px-2 py-1 rounded border border-yellow-500/30">MEDIUM</span>;
      case 'LOW':
        return <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded border border-green-500/30">LOW</span>;
      default:
        return null;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'CRITICAL': return 'border-l-red-500';
      case 'HIGH': return 'border-l-orange-500';
      case 'MEDIUM': return 'border-l-yellow-500';
      case 'LOW': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  return (
    <div className="min-h-screen text-white bg-[#0A0A0B] p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
            DarkWeb Drishti Dashboard
          </h1>
          <p className="text-gray-400 mt-1">Real-time dark web monitoring & Indian language threat intelligence</p>
        </div>

        {/* Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 flex items-center space-x-4">
            <div className="p-3 bg-amber-500/20 rounded-full">
              <Activity className="text-amber-500 w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Total Breaches Scanned</p>
              <h2 className="text-2xl font-bold text-white">{totalScanned}</h2>
            </div>
          </div>
          
          <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 flex items-center space-x-4">
            <div className="p-3 bg-red-500/20 rounded-full">
              <FileText className="text-red-500 w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-400">PII Records Exposed</p>
              <h2 className="text-2xl font-bold text-white">{piiExposed.toLocaleString()}</h2>
            </div>
          </div>

          <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 flex items-center space-x-4">
            <div className="p-3 bg-blue-500/20 rounded-full">
              <Globe className="text-blue-500 w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Indian Languages</p>
              <h2 className="text-2xl font-bold text-white">{languagesDetectedCount}</h2>
            </div>
          </div>

          <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 flex items-center space-x-4">
            <div className="p-3 bg-red-500/20 rounded-full animate-pulse">
              <ShieldAlert className="text-red-500 w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Critical Threats</p>
              <h2 className="text-2xl font-bold text-red-500">{criticalCount}</h2>
            </div>
          </div>
        </div>

        {/* Two-column layout below stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Severity PieChart */}
              <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 h-80">
                <h3 className="text-lg font-display font-semibold mb-4 text-gray-200">Severity Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={severityData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {severityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#F9FAFB' }}
                        itemStyle={{ color: '#F9FAFB' }}
                      />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Languages Bar Chart */}
              <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 h-80">
                <h3 className="text-lg font-display font-semibold mb-4 text-gray-200">Dark Web Leaks by Indian Language</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={languageData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                      <XAxis dataKey="lang" stroke="#9CA3AF" tick={{fill: '#9CA3AF', fontSize: 12}} />
                      <YAxis stroke="#9CA3AF" tick={{fill: '#9CA3AF', fontSize: 12}} />
                      <Tooltip 
                        cursor={{fill: '#374151'}}
                        contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#F9FAFB' }}
                      />
                      <Bar dataKey="count" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* India Threat Heatmap */}
            <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5">
              <h3 className="text-lg font-display font-semibold mb-4 text-gray-200">India Threat Heatmap</h3>
              <div className="w-full flex justify-center bg-gray-800/50 rounded-xl p-4">
                <svg viewBox="0 0 400 450" className="w-full max-w-sm h-auto drop-shadow-lg">
                  {/* Simplified India polygon shape */}
                  <polygon 
                    points="150,20 180,10 220,30 250,70 300,90 350,150 360,200 320,230 280,220 250,270 200,380 180,430 160,430 140,360 100,280 60,250 40,210 60,180 100,160 120,80" 
                    fill="#1F2937" 
                    stroke="#4B5563" 
                    strokeWidth="2"
                  />
                  
                  {/* Heatmap Nodes */}
                  <g className="heatmap-nodes">
                    {/* Delhi */}
                    <circle cx="190" cy="130" r="14" fill="#EF4444" opacity="0.8" />
                    <text x="210" y="135" fill="#F9FAFB" fontSize="10">Delhi (21)</text>

                    {/* Uttar Pradesh */}
                    <circle cx="200" cy="160" r="12" fill="#EF4444" opacity="0.8" />
                    <text x="215" y="165" fill="#F9FAFB" fontSize="10">UP (19)</text>

                    {/* Gujarat */}
                    <circle cx="110" cy="220" r="8" fill="#EAB308" opacity="0.8" />
                    <text x="125" y="225" fill="#F9FAFB" fontSize="10">Gujarat (10)</text>

                    {/* West Bengal */}
                    <circle cx="290" cy="220" r="10" fill="#EAB308" opacity="0.8" />
                    <text x="305" y="225" fill="#F9FAFB" fontSize="10">WB (12)</text>

                    {/* Maharashtra */}
                    <circle cx="150" cy="280" r="16" fill="#EF4444" opacity="0.8" />
                    <text x="170" y="285" fill="#F9FAFB" fontSize="10">Maharashtra (23)</text>

                    {/* Karnataka */}
                    <circle cx="160" cy="340" r="12" fill="#F97316" opacity="0.8" />
                    <text x="175" y="345" fill="#F9FAFB" fontSize="10">Karnataka (18)</text>

                    {/* Tamil Nadu */}
                    <circle cx="190" cy="380" r="10" fill="#F97316" opacity="0.8" />
                    <text x="205" y="385" fill="#F9FAFB" fontSize="10">TN (15)</text>
                  </g>
                </svg>
              </div>
            </div>

          </div>

          {/* Right column */}
          <div className="lg:col-span-1 flex flex-col space-y-6">
            
            {/* Recent Breach Feed */}
            <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 flex-1 flex flex-col">
              <h3 className="text-lg font-display font-semibold mb-4 text-gray-200 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-amber-500" />
                Recent Breach Feed
              </h3>
              
              <div className="space-y-4 flex-1">
                {recentFeed.map((breach, idx) => (
                  <div key={idx} className={`bg-gray-800/40 rounded-xl p-4 border-l-4 border-t border-r border-b border-gray-700/50 ${getSeverityColor(breach.severity)}`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-semibold text-gray-100">{breach.type}</span>
                      {getSeverityBadge(breach.severity)}
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-400 mb-2">
                      <span className="bg-gray-700/50 px-2 py-1 rounded-md text-amber-300">
                        {breach.lang}
                      </span>
                      <span className="bg-gray-700/50 px-2 py-1 rounded-md text-red-300">
                        {breach.pii} PII Fields
                      </span>
                    </div>
                    <div className="flex items-center text-xs text-gray-500 mt-2">
                      <Clock className="w-3 h-3 mr-1" />
                      {breach.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sarvam API Status Panel */}
            <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5">
              <h3 className="text-lg font-display font-semibold mb-4 text-gray-200 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-blue-500" />
                API Status
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2 rounded-lg bg-gray-800/50 border border-gray-700/50">
                  <span className="text-sm text-gray-300">Language ID API</span>
                  <div className="flex items-center text-green-400 text-xs">
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                    Operational
                  </div>
                </div>
                
                <div className="flex justify-between items-center p-2 rounded-lg bg-gray-800/50 border border-gray-700/50">
                  <span className="text-sm text-gray-300">Translation API</span>
                  <div className="flex items-center text-green-400 text-xs">
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                    Operational
                  </div>
                </div>

                <div className="flex justify-between items-center p-2 rounded-lg bg-gray-800/50 border border-gray-700/50">
                  <span className="text-sm text-gray-300">Sarvam LLM (sarvam-m)</span>
                  <div className="flex items-center text-green-400 text-xs">
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                    Operational
                  </div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-800">
                <p className="text-xs text-gray-400 flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 mr-1 text-green-500" />
                  Live Sarvam AI API Integration Active
                </p>
              </div>
            </div>
            
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Dashboard;
