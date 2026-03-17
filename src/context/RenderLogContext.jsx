import React, { createContext, useContext, useState, useCallback } from "react";

export const RenderLogContext = createContext(null);

export const useRenderLog = () => {
  const ctx = useContext(RenderLogContext);
  if (!ctx) throw new Error("useRenderLog must be used inside RenderLogProvider");
  return ctx;
};

export const RenderLogProvider = ({ children }) => {
  const [logs, setLogs] = useState([]);

  const log = useCallback((component, reason) => {
    const entry = {
      id: Date.now() + Math.random(),
      component,
      reason,
      time: new Date().toLocaleTimeString(),
    };
    setLogs(prev => [entry, ...prev].slice(0, 30)); // keep last 30
  }, []);

  const clearLogs = useCallback(() => setLogs([]), []);

  return (
    <RenderLogContext.Provider value={{ logs, log, clearLogs }}>
      {children}
    </RenderLogContext.Provider>
  );
};
