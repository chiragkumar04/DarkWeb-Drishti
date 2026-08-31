import { createContext, useContext, useState } from 'react';

const BreachContext = createContext();

export function BreachProvider({ children }) {
  const [analyses, setAnalyses] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [stats, setStats] = useState({
    totalScanned: 0,
    piiExposed: 0,
    languagesDetected: [],
    criticalCount: 0
  });

  const addAnalysis = (result, originalText, language) => {
    const entry = {
      id: Date.now(),
      timestamp: new Date(),
      result,
      originalText,
      language
    };
    setAnalyses(prev => [entry, ...prev]);
    setStats(prev => {
      const langs = prev.languagesDetected.includes(language) 
        ? prev.languagesDetected 
        : [...prev.languagesDetected, language];
      return {
        totalScanned: prev.totalScanned + 1,
        piiExposed: prev.piiExposed + (result.pii_count || 0),
        languagesDetected: langs,
        criticalCount: prev.criticalCount + (result.severity === 'CRITICAL' ? 1 : 0)
      };
    });
    return entry;
  };

  const addAlert = (alert) => {
    setAlerts(prev => [{ ...alert, id: Date.now(), timestamp: new Date() }, ...prev]);
  };

  return (
    <BreachContext.Provider value={{ analyses, alerts, stats, addAnalysis, addAlert }}>
      {children}
    </BreachContext.Provider>
  );
}

export const useBreach = () => useContext(BreachContext);
