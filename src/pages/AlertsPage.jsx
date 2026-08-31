import React, { useState } from 'react';
import { useBreach } from '../context/BreachContext';
import { generateAlert } from '../api/sarvamClient';
import SeverityBadge from '../components/common/SeverityBadge';
import LoadingPulse from '../components/common/LoadingPulse';
import { Bell, Globe, Copy, CheckCircle2, Send, AlertTriangle, Languages, Clock } from 'lucide-react';

const LANGUAGES = [
  { code: 'hi-IN', name: 'Hindi', emoji: '🇮🇳', native: 'हिन्दी' },
  { code: 'ta-IN', name: 'Tamil', emoji: '🌐', native: 'தமிழ்' },
  { code: 'te-IN', name: 'Telugu', emoji: '🌏', native: 'తెలుగు' },
  { code: 'bn-IN', name: 'Bengali', emoji: '🌿', native: 'বাংলা' },
  { code: 'kn-IN', name: 'Kannada', emoji: '🌺', native: 'ಕನ್ನಡ' },
  { code: 'ml-IN', name: 'Malayalam', emoji: '🌴', native: 'മലയാളം' },
  { code: 'gu-IN', name: 'Gujarati', emoji: '🌾', native: 'ગુજરાતી' },
  { code: 'mr-IN', name: 'Marathi', emoji: '🏔️', native: 'मराठी' },
  { code: 'pa-IN', name: 'Punjabi', emoji: '🌊', native: 'ਪੰਜਾਬੀ' },
  { code: 'en-IN', name: 'English', emoji: '🔤', native: 'English' },
];

export default function AlertsPage() {
  const { analyses, addAlert } = useBreach();
  
  const [selectedBreach, setSelectedBreach] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [generatedAlert, setGeneratedAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [alertHistory, setAlertHistory] = useState([]);

  async function handleGenerateAlert(lang) {
    if (!selectedBreach) return;
    
    setSelectedLanguage(lang.code);
    setLoading(true);
    setError(null);
    setGeneratedAlert(null);
    
    try {
      const result = await generateAlert(selectedBreach.result, lang.name, lang.code);
      setGeneratedAlert(result.alert);
      const historyEntry = {
        id: Date.now(),
        timestamp: new Date(),
        language: lang.name,
        languageCode: lang.code,
        breachType: selectedBreach.result.breach_type,
        severity: selectedBreach.result.severity,
        alertText: result.alert
      };
      setAlertHistory(prev => [historyEntry, ...prev]);
      if (addAlert) addAlert(historyEntry);
    } catch (err) {
      setError(err.message || 'Alert generation failed');
    } finally {
      setLoading(false);
    }
  }

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selectedLangObj = LANGUAGES.find(l => l.code === selectedLanguage);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* LEFT PANEL */}
        <div className="xl:col-span-3">
          <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 h-full">
            <h2 className="text-xl font-semibold text-gray-100 flex items-center mb-4">
              <Bell className="w-5 h-5 mr-2 text-amber-500" />
              Select Breach
            </h2>
            
            {(!analyses || analyses.length === 0) ? (
              <div className="text-gray-400 text-sm py-4 text-center bg-gray-800/30 rounded-xl border border-dashed border-gray-700">
                No breaches analyzed yet. Use the Breach Scanner to analyze data first.
              </div>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {analyses.map((analysis) => {
                  const isSelected = selectedBreach?.id === analysis.id;
                  return (
                    <div 
                      key={analysis.id}
                      onClick={() => setSelectedBreach(analysis)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                        isSelected 
                          ? 'border-amber-500 bg-amber-500/5' 
                          : 'border-gray-800 hover:border-gray-600 bg-gray-800/30'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium text-gray-200 text-sm">
                          {analysis.result.breach_type || 'Unknown Type'}
                        </span>
                        <SeverityBadge severity={analysis.result.severity} size="sm" />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{new Date(analysis.timestamp).toLocaleDateString()}</span>
                        <span>{analysis.result.pii_count || 0} PII</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* CENTER PANEL */}
        <div className="xl:col-span-5">
          <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 h-full">
            <h2 className="text-xl font-semibold text-gray-100 flex items-center mb-4">
              <Languages className="w-5 h-5 mr-2 text-amber-500" />
              Generate Alert
            </h2>
            
            {!selectedBreach ? (
              <div className="flex items-center justify-center h-[200px] text-gray-400 text-sm border border-dashed border-gray-700 rounded-xl bg-gray-800/20">
                Select a breach from the left panel to generate alerts
              </div>
            ) : (
              <div>
                <div className="mb-5 p-4 rounded-xl bg-gray-800/50 border border-gray-700">
                  <h3 className="text-sm font-medium text-gray-300 mb-2">Selected Analysis</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-100 font-semibold">{selectedBreach.result.breach_type}</span>
                    <SeverityBadge severity={selectedBreach.result.severity} size="sm" />
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {selectedBreach.result.pii_count || 0} sensitive records identified
                  </div>
                </div>

                <h3 className="text-sm font-medium text-gray-300 mb-3">Select Language</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {LANGUAGES.map(lang => {
                    const isSelected = selectedLanguage === lang.code;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => handleGenerateAlert(lang)}
                        className={`px-4 py-3 rounded-xl border text-left transition-all duration-200 flex flex-col ${
                          isSelected
                            ? 'border-amber-500 bg-amber-500/10'
                            : 'border-gray-700 bg-gray-800/80 hover:border-amber-500/50'
                        }`}
                      >
                        <span className="text-xl mb-1">{lang.emoji}</span>
                        <span className="text-sm font-medium text-gray-200">{lang.name}</span>
                        <span className="text-xs text-gray-500">{lang.native}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="xl:col-span-4">
          <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 h-full flex flex-col">
            <h2 className="text-xl font-semibold text-gray-100 flex items-center mb-4">
              <Send className="w-5 h-5 mr-2 text-amber-500" />
              Alert Preview
            </h2>
            
            <div className="flex-1 flex flex-col">
              {loading ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center border border-dashed border-gray-700 rounded-xl bg-gray-800/20">
                  <LoadingPulse />
                  <p className="mt-4 text-sm text-amber-500/80">
                    Generating alert in {selectedLangObj?.name}...
                  </p>
                </div>
              ) : error ? (
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center border border-red-900/30 rounded-xl bg-red-900/10">
                  <AlertTriangle className="w-8 h-8 text-red-500 mb-3" />
                  <p className="text-sm text-red-400">{error}</p>
                </div>
              ) : generatedAlert ? (
                <div className="flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{selectedLangObj?.emoji}</span>
                      <div>
                        <p className="text-sm font-medium text-gray-200">{selectedLangObj?.name}</p>
                        <p className="text-xs text-gray-500">{selectedLangObj?.native}</p>
                      </div>
                    </div>
                    <SeverityBadge severity={selectedBreach.result.severity} />
                  </div>
                  
                  <div className="relative flex-1 bg-gray-800/50 border-l-4 border-l-amber-500 rounded-r-xl p-4 mb-4 whitespace-pre-wrap text-sm text-gray-300 font-medium">
                    {generatedAlert}
                  </div>
                  
                  <div className="flex items-center gap-3 mt-auto">
                    <button 
                      onClick={() => handleCopy(generatedAlert)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl transition-colors text-sm font-medium"
                    >
                      {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied!' : 'Copy Alert'}
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 rounded-xl transition-colors text-sm font-medium">
                      <Send className="w-4 h-4" />
                      Send Now
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-500 text-sm border border-dashed border-gray-800 rounded-xl bg-gray-800/10">
                  Select a language to preview alert
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5">
        <h2 className="text-xl font-semibold text-gray-100 flex items-center mb-4">
          <Clock className="w-5 h-5 mr-2 text-amber-500" />
          Alert History
        </h2>
        
        {alertHistory.length === 0 ? (
          <div className="text-gray-400 text-sm py-6 text-center border border-dashed border-gray-700 rounded-xl">
            No alerts generated yet
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-800/50 text-gray-400 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 rounded-tl-lg">Timestamp</th>
                  <th className="px-4 py-3">Language</th>
                  <th className="px-4 py-3">Breach Type</th>
                  <th className="px-4 py-3">Severity</th>
                  <th className="px-4 py-3 rounded-tr-lg">Actions</th>
                </tr>
              </thead>
              <tbody>
                {alertHistory.map((history) => (
                  <tr key={history.id} className="border-t border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-4 py-3 text-gray-300">
                      {new Date(history.timestamp).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-gray-300 font-medium">
                      {history.language}
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {history.breachType}
                    </td>
                    <td className="px-4 py-3">
                      <SeverityBadge severity={history.severity} size="sm" />
                    </td>
                    <td className="px-4 py-3">
                      <button 
                        onClick={() => handleCopy(history.alertText)}
                        className="p-1.5 text-gray-400 hover:text-white bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                        title="Copy alert text"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
