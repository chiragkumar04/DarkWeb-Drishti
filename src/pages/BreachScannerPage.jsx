import React, { useState } from 'react';
import { useBreach } from '../context/BreachContext';
import { identifyLanguage, translateText, analyzeBreach } from '../api/sarvamClient';
import { SAMPLE_BREACHES } from '../data/sampleBreaches';
import SeverityBadge from '../components/common/SeverityBadge';
import PiiTable from '../components/common/PiiTable';
import LoadingPulse from '../components/common/LoadingPulse';
import { 
  Search, Languages, Bot, CheckCircle2, AlertTriangle, 
  Shield, FileWarning, Users, Building2, Fingerprint, 
  Copy, ChevronRight 
} from 'lucide-react';

export default function BreachScannerPage() {
  const [inputText, setInputText] = useState('');
  const [selectedSample, setSelectedSample] = useState(null);
  const [pipelineStage, setPipelineStage] = useState(0); // 0=idle, 1=language detection, 2=translation, 3=analysis, 4=complete
  const [pipelineResults, setPipelineResults] = useState({ language: null, translation: null, analysis: null });
  const [error, setError] = useState(null);
  const [recentScans, setRecentScans] = useState([]);
  
  // Use context for history tracking if needed
  // Note: addAnalysis might be available on context, we destructure it if present
  const breachContext = useBreach();
  const addAnalysis = breachContext?.addAnalysis || (() => {});

  async function handleAnalyze() {
    if (inputText.length < 50) { 
      setError('Paste at least 50 characters'); 
      return; 
    }
    setError(null);
    setPipelineStage(1);
    setPipelineResults({ language: null, translation: null, analysis: null });
    
    try {
      // Step 1: Language ID
      const langResult = await identifyLanguage(inputText);
      const langCode = langResult.language_code || 'hi-IN';
      const langScript = langResult.script || 'Unknown';
      setPipelineResults(prev => ({ ...prev, language: { code: langCode, script: langScript } }));
      setPipelineStage(2);
      
      // Step 2: Translation
      let translatedText = inputText;
      if (langCode !== 'en-IN') {
        const transResult = await translateText(inputText, langCode);
        translatedText = transResult.translated_text || inputText;
      }
      setPipelineResults(prev => ({ ...prev, translation: { text: translatedText, charCount: translatedText.length } }));
      setPipelineStage(3);
      
      // Step 3: Analysis
      const analysisResult = await analyzeBreach(inputText, langCode, translatedText);
      setPipelineResults(prev => ({ ...prev, analysis: analysisResult }));
      setPipelineStage(4);
      
      // Add to context and recent scans
      addAnalysis(analysisResult, inputText, langCode);
      setRecentScans(prev => [{ 
        id: Date.now(), 
        language: langCode, 
        severity: analysisResult.severity, 
        timestamp: new Date(), 
        result: analysisResult 
      }, ...prev]);
    } catch (err) {
      setError(err.message || 'Analysis failed. Check your Sarvam API key.');
      setPipelineStage(0);
    }
  }

  const handleSampleClick = (sample, index) => {
    setInputText(sample.text);
    setSelectedSample(index);
    setPipelineStage(0);
  };

  const getSeverityColor = (severity) => {
    switch(severity?.toUpperCase()) {
      case 'CRITICAL': return 'bg-red-500/20 border-red-500 text-red-500';
      case 'HIGH': return 'bg-orange-500/20 border-orange-500 text-orange-500';
      case 'MEDIUM': return 'bg-yellow-500/20 border-yellow-500 text-yellow-500';
      default: return 'bg-green-500/20 border-green-500 text-green-500';
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 p-6">
      <style dangerouslySetInnerHTML={{__html: `
        .radar-container {
          position: relative;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          border: 1px solid #374151;
          margin: 0 auto;
          overflow: hidden;
          background: radial-gradient(circle, rgba(16,185,129,0.05) 0%, rgba(0,0,0,0) 70%);
        }
        .radar-container::before {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          width: 100px; height: 100px;
          border: 1px solid #374151;
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }
        .radar-container::after {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          width: 150px; height: 150px;
          border: 1px solid #374151;
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }
        .radar-sweep {
          position: absolute;
          top: 0; left: 50%;
          width: 100px; height: 100px;
          background: linear-gradient(90deg, rgba(34,197,94,0.5) 0%, transparent 100%);
          transform-origin: bottom left;
          animation: radar-sweep 2s infinite linear;
        }
        @keyframes radar-sweep {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.5s ease-out;
        }
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}} />

      <h1 className="text-3xl font-bold mb-6 text-white border-b border-gray-800 pb-4">Breach Scanner</h1>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN — Input Panel */}
        <div className="xl:col-span-4 space-y-6">
          <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center space-x-3 mb-2">
              <Fingerprint className="w-6 h-6 text-amber-500" />
              <h2 className="text-xl font-bold text-white">Paste Breach Data</h2>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              Supports Hindi, Tamil, Telugu, Bengali, Kannada, Hinglish, and 18 more Indian languages
            </p>

            <div className="mb-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Quick Load Samples</h3>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_BREACHES?.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSampleClick(sample, idx)}
                    className={`px-3 py-2 rounded-lg border text-xs transition-colors flex-1 min-w-[100px] truncate ${
                      selectedSample === idx 
                        ? 'border-amber-500 bg-amber-500/10 text-amber-400' 
                        : 'bg-gray-800/80 border-gray-700 hover:border-amber-500/50 text-gray-300'
                    }`}
                  >
                    {sample.emoji} {sample.label}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={12}
              className="w-full bg-gray-800/50 border border-gray-700 rounded-xl p-4 text-sm text-gray-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 resize-none font-mono"
              placeholder="Paste raw data from dark web paste sites, Telegram dumps, or forum leaks..."
            />
            <div className="text-right text-xs text-gray-500 mt-2 mb-6">
              {inputText.length} characters
            </div>

            <button
              onClick={handleAnalyze}
              disabled={inputText.length < 50 || (pipelineStage > 0 && pipelineStage < 4)}
              className={`w-full font-bold py-3 rounded-xl transition-all flex items-center justify-center space-x-2 ${
                inputText.length < 50 || (pipelineStage > 0 && pipelineStage < 4)
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'bg-amber-500 hover:bg-amber-600 text-black'
              }`}
            >
              {pipelineStage > 0 && pipelineStage < 4 ? (
                <>
                  <LoadingPulse className="w-5 h-5 text-gray-500" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>ANALYZE THREAT</span>
                </>
              )}
            </button>

            {error && (
              <div className="mt-4 p-3 bg-red-900/30 border border-red-500/50 rounded-lg flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            {recentScans.length > 0 && (
              <div className="mt-8 border-t border-gray-800 pt-6">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Recent Scans</h3>
                <div className="space-y-2">
                  {recentScans.slice(0, 3).map(scan => (
                    <div key={scan.id} className="flex items-center justify-between p-2 hover:bg-gray-800/50 rounded-lg cursor-pointer transition-colors" onClick={() => {
                        setPipelineResults({ language: {code: scan.language}, translation: null, analysis: scan.result });
                        setPipelineStage(4);
                    }}>
                      <div className="text-xs text-gray-400 flex items-center space-x-2">
                        <span>{scan.timestamp.toLocaleTimeString()}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                        <span className="uppercase">{scan.language}</span>
                      </div>
                      <SeverityBadge severity={scan.severity} size="sm" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CENTER COLUMN — Pipeline Visualization */}
        <div className="xl:col-span-4">
          <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 sticky top-6">
            <div className="flex items-center space-x-3 mb-8 pb-4 border-b border-gray-800">
              <Bot className="w-6 h-6 text-blue-400" />
              <h2 className="text-xl font-bold text-white">Sarvam AI Pipeline</h2>
            </div>

            {pipelineStage === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="radar-container mb-8">
                  <div className="radar-sweep"></div>
                </div>
                <h3 className="text-green-400 font-semibold mb-2">Monitoring Indian Dark Web Sources...</h3>
                <p className="text-xs text-gray-500 mb-6">हिन्दी · தமிழ் · తెలుగు · বাংলা · ಕನ್ನಡ · മലയാളം</p>
                <div className="bg-gray-800/50 rounded-full px-4 py-1.5 text-xs text-gray-400 border border-gray-700">
                  APIs Ready: Language ID ✓ · Translation ✓ · LLM ✓
                </div>
              </div>
            ) : (
              <div className="relative">
                {/* Connecting Lines Context */}
                <div className="absolute left-8 top-12 bottom-12 w-0.5 bg-gray-800 z-0"></div>
                
                {/* Step 1 */}
                <div className={`relative z-10 pipeline-step border rounded-xl p-4 mb-4 transition-all duration-500 flex flex-col ${
                  pipelineStage === 1 ? 'border-amber-500 bg-amber-500/5' : 
                  pipelineStage > 1 ? 'border-green-500/50 bg-green-500/5' : 
                  'border-gray-800 bg-gray-900/50'
                }`}>
                  <div className="flex items-start space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      pipelineStage > 1 ? 'bg-green-500/20 text-green-500' : 'bg-gray-800 text-gray-400'
                    }`}>
                      <Search className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-200">Language Identification</h4>
                      <p className="text-xs text-gray-500 mb-2">Sarvam Language ID API</p>
                      
                      {pipelineStage === 1 && (
                        <div className="flex items-center space-x-2 text-amber-500 text-sm">
                          <LoadingPulse className="w-4 h-4" />
                          <span>Calling Sarvam Language ID API...</span>
                        </div>
                      )}
                      
                      {pipelineStage > 1 && pipelineResults.language && (
                        <div className="flex items-center space-x-2 text-green-400 text-sm">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Detected: {pipelineResults.language.code} · {pipelineResults.language.script} Script</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className={`w-0.5 h-6 mx-8 z-0 ${pipelineStage > 1 ? 'bg-green-500/50' : 'bg-gray-800'}`}></div>

                {/* Step 2 */}
                <div className={`relative z-10 pipeline-step border rounded-xl p-4 mb-4 transition-all duration-500 flex flex-col ${
                  pipelineStage === 2 ? 'border-amber-500 bg-amber-500/5' : 
                  pipelineStage > 2 ? 'border-green-500/50 bg-green-500/5' : 
                  'border-gray-800 bg-gray-900/50'
                }`}>
                  <div className="flex items-start space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      pipelineStage > 2 ? 'bg-green-500/20 text-green-500' : 'bg-gray-800 text-gray-400'
                    }`}>
                      <Languages className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-200">Translation to English</h4>
                      <p className="text-xs text-gray-500 mb-2">Sarvam Translate API</p>
                      
                      {pipelineStage === 2 && (
                        <div className="flex items-center space-x-2 text-amber-500 text-sm">
                          <LoadingPulse className="w-4 h-4" />
                          <span>Translating with Sarvam Translate...</span>
                        </div>
                      )}
                      
                      {pipelineStage > 2 && pipelineResults.translation && (
                        <div className="flex items-center space-x-2 text-green-400 text-sm">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Translated {pipelineResults.translation.charCount} characters</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className={`w-0.5 h-6 mx-8 z-0 ${pipelineStage > 2 ? 'bg-green-500/50' : 'bg-gray-800'}`}></div>

                {/* Step 3 */}
                <div className={`relative z-10 pipeline-step border rounded-xl p-4 transition-all duration-500 flex flex-col ${
                  pipelineStage === 3 ? 'border-amber-500 bg-amber-500/5' : 
                  pipelineStage > 3 ? 'border-green-500/50 bg-green-500/5' : 
                  'border-gray-800 bg-gray-900/50 opacity-50'
                }`}>
                  <div className="flex items-start space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      pipelineStage > 3 ? 'bg-green-500/20 text-green-500' : 'bg-gray-800 text-gray-400'
                    }`}>
                      <Bot className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-200">PII Extraction & Threat Analysis</h4>
                      <p className="text-xs text-gray-500 mb-2">Sarvam LLM — sarvam-m</p>
                      
                      {pipelineStage === 3 && (
                        <div className="flex items-center space-x-2 text-amber-500 text-sm">
                          <LoadingPulse className="w-4 h-4" />
                          <span>Analyzing with sarvam-m LLM...</span>
                        </div>
                      )}
                      
                      {pipelineStage > 3 && pipelineResults.analysis && (
                        <div className="flex items-center space-x-2 text-green-400 text-sm">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Found {pipelineResults.analysis.pii_found?.length || 0} PII entities · {pipelineResults.analysis.severity}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN — Results Panel */}
        <div className="xl:col-span-4">
          {pipelineStage === 4 && pipelineResults.analysis ? (
            <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-5 animate-slide-in-right space-y-6">
              
              {/* Severity Banner */}
              <div className={`p-4 rounded-xl border flex items-center justify-between ${getSeverityColor(pipelineResults.analysis.severity)}`}>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1 opacity-80">THREAT SEVERITY</div>
                  <div className="text-2xl font-black">{pipelineResults.analysis.severity}</div>
                </div>
                {pipelineResults.analysis.risk_score && (
                  <div className="text-right">
                    <div className="text-3xl font-black">{pipelineResults.analysis.risk_score}/100</div>
                    <div className="text-xs opacity-80">Risk Score</div>
                  </div>
                )}
              </div>

              {/* Breach Summary */}
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Breach Summary</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
                    <div className="flex items-center space-x-2 text-gray-400 mb-1">
                      <FileWarning className="w-4 h-4" />
                      <span className="text-xs">Breach Type</span>
                    </div>
                    <div className="font-semibold text-gray-200">{pipelineResults.analysis.breach_type || 'Unknown'}</div>
                  </div>
                  <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
                    <div className="flex items-center space-x-2 text-gray-400 mb-1">
                      <Shield className="w-4 h-4" />
                      <span className="text-xs">PII Records</span>
                    </div>
                    <div className="font-semibold text-gray-200">{pipelineResults.analysis.pii_found?.length || 0} Found</div>
                  </div>
                  <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
                    <div className="flex items-center space-x-2 text-gray-400 mb-1">
                      <Users className="w-4 h-4" />
                      <span className="text-xs">Victims (Est.)</span>
                    </div>
                    <div className="font-semibold text-gray-200">{pipelineResults.analysis.estimated_victims || 'Unknown'}</div>
                  </div>
                  <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
                    <div className="flex items-center space-x-2 text-gray-400 mb-1">
                      <Building2 className="w-4 h-4" />
                      <span className="text-xs">Sector</span>
                    </div>
                    <div className="font-semibold text-gray-200">{pipelineResults.analysis.affected_sectors?.join(', ') || 'Various'}</div>
                  </div>
                </div>
              </div>

              {/* PII Breakdown Table */}
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Exposed PII Types</h3>
                <PiiTable piiFound={pipelineResults.analysis.pii_found || []} />
              </div>

              {/* Recommended Actions */}
              {pipelineResults.analysis.recommended_actions?.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Recommended Actions</h3>
                  <div className="space-y-2">
                    {pipelineResults.analysis.recommended_actions.map((action, i) => (
                      <div key={i} className="flex items-start space-x-3 text-sm bg-gray-800/30 p-3 rounded-lg">
                        <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">{i+1}</span>
                        <p className="text-gray-300">{action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* India Risk Note */}
              {pipelineResults.analysis.india_specific_risk && (
                <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-xl">
                  <div className="flex items-center space-x-2 text-red-400 font-semibold mb-2 text-sm">
                    <AlertTriangle className="w-4 h-4" />
                    <span>India-Specific Risk</span>
                  </div>
                  <p className="text-sm text-gray-300">{pipelineResults.analysis.india_specific_risk}</p>
                </div>
              )}

              {/* Alert Messages */}
              {((pipelineResults.analysis.alert_message_hindi) || (pipelineResults.analysis.alert_message_english)) && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Auto-Generated Citizen Alerts</h3>
                  <div className="space-y-3">
                    {pipelineResults.analysis.alert_message_hindi && (
                      <div className="bg-gray-800/80 p-3 rounded-xl border border-gray-700 relative group">
                        <div className="text-xs text-gray-500 mb-1">Hindi Alert (SMS/WhatsApp)</div>
                        <p className="text-sm text-gray-200 font-medium">{pipelineResults.analysis.alert_message_hindi}</p>
                        <button className="absolute top-3 right-3 text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                    {pipelineResults.analysis.alert_message_english && (
                      <div className="bg-gray-800/80 p-3 rounded-xl border border-gray-700 relative group">
                        <div className="text-xs text-gray-500 mb-1">English Alert (SMS/WhatsApp)</div>
                        <p className="text-sm text-gray-200">{pipelineResults.analysis.alert_message_english}</p>
                        <button className="absolute top-3 right-3 text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>
          ) : pipelineStage > 0 ? (
            <div className="h-full flex items-center justify-center bg-gray-900/30 border border-dashed border-gray-800 rounded-2xl p-8 text-center text-gray-500">
              <p>Waiting for pipeline completion to display full analysis results...</p>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-gray-900/30 border border-dashed border-gray-800 rounded-2xl p-8 text-center">
              <Shield className="w-16 h-16 text-gray-800 mb-4" />
              <h3 className="text-lg font-semibold text-gray-400 mb-2">Results Panel</h3>
              <p className="text-sm text-gray-600 max-w-sm">
                Paste raw breach data and run the Sarvam AI pipeline to see extracted intelligence, severity, and mitigation steps.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
