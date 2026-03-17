import React, { useEffect } from "react";
import { useRenderLog } from "../context/RenderLogContext";
import { useTheme } from "../context/ThemeContext";

const COLORS = {
  Navbar: "#38bdf8",
  AuthPanel: "#818cf8",
  ThemePanel: "#fbbf24",
  ProductList: "#22c55e",
  CartPanel: "#22c55e",
  RenderLog: "#f87171",
};

const RenderLog = () => {
  const { logs, clearLogs, log } = useRenderLog();
  const { theme } = useTheme();

  useEffect(() => { log("RenderLog", "RenderLogContext changed"); });

  const s = {
    card: { background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: "12px", padding: "20px" },
    title: { color: theme.primary, fontWeight: "700", fontSize: "1rem", marginBottom: "4px", display: "flex", justifyContent: "space-between", alignItems: "center" },
    subtitle: { color: theme.textMuted, fontSize: "0.75rem", marginBottom: "14px" },
    logBox: { background: theme.bg, borderRadius: "8px", maxHeight: "280px", overflowY: "auto", padding: "10px", border: `1px solid ${theme.border}` },
    entry: { display: "flex", gap: "8px", alignItems: "flex-start", marginBottom: "6px", fontSize: "0.8rem" },
    badge: (comp) => ({ background: (COLORS[comp] || "#94a3b8") + "22", color: COLORS[comp] || "#94a3b8", padding: "1px 8px", borderRadius: "10px", fontWeight: "600", whiteSpace: "nowrap", minWidth: "90px", textAlign: "center" }),
    reason: { color: theme.textMuted },
    time: { color: theme.border, marginLeft: "auto", whiteSpace: "nowrap" },
    clearBtn: { background: "transparent", border: `1px solid ${theme.border}`, color: theme.textMuted, borderRadius: "6px", padding: "4px 12px", cursor: "pointer", fontSize: "0.8rem" },
    info: { background: theme.surface2, borderRadius: "6px", padding: "10px 12px", fontSize: "0.78rem", color: theme.textMuted, marginTop: "10px", lineHeight: "1.6" },
  };

  return (
    <div style={s.card}>
      <div style={s.title}>
        📊 Re-render Log
        <button style={s.clearBtn} onClick={clearLogs}>Clear</button>
      </div>
      <div style={s.subtitle}>Live component re-render tracker — {logs.length} events</div>
      <div style={s.logBox}>
        {logs.length === 0 && <div style={{ color: theme.textMuted, textAlign: "center", padding: "20px", fontSize: "0.85rem" }}>No renders yet — interact with the panels above!</div>}
        {logs.map(entry => (
          <div key={entry.id} style={s.entry}>
            <span style={s.badge(entry.component)}>{entry.component}</span>
            <span style={s.reason}>{entry.reason}</span>
            <span style={s.time}>{entry.time}</span>
          </div>
        ))}
      </div>
      <div style={s.info}>
        💡 <strong>Key insight:</strong> When you change the Theme, <em>only</em> ThemeContext consumers re-render.
        When you update Cart, only CartContext consumers re-render. Unrelated components stay untouched.
        <strong> React.memo</strong> on ProductCard further prevents unnecessary child re-renders.
      </div>
    </div>
  );
};

export default RenderLog;
