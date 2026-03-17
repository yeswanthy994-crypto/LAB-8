import React, { useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { useRenderLog } from "../context/RenderLogContext";

const ThemePanel = () => {
  const { theme, themeName, setTheme, toggleTheme, availableThemes } = useTheme();
  const { log } = useRenderLog();

  useEffect(() => { log("ThemePanel", "ThemeContext changed"); });

  const s = {
    card: { background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: "12px", padding: "20px" },
    title: { color: theme.primary, fontWeight: "700", fontSize: "1rem", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" },
    tag: (color) => ({ background: color + "22", color, padding: "2px 8px", borderRadius: "10px", fontSize: "0.75rem", fontWeight: "600" }),
    themeGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "12px" },
    themeBtn: (name) => ({
      background: name === themeName ? theme.primary : theme.surface2,
      color: name === themeName ? theme.bg : theme.text,
      border: `2px solid ${name === themeName ? theme.primary : theme.border}`,
      borderRadius: "8px",
      padding: "10px 8px",
      cursor: "pointer",
      fontWeight: name === themeName ? "700" : "400",
      fontSize: "0.85rem",
      textTransform: "capitalize",
    }),
    toggleBtn: { background: theme.surface2, border: `1px solid ${theme.border}`, color: theme.text, borderRadius: "6px", padding: "10px 16px", cursor: "pointer", width: "100%", fontSize: "0.9rem" },
    swatch: { display: "flex", gap: "6px", marginTop: "12px", flexWrap: "wrap" },
    dot: (color) => ({ width: "20px", height: "20px", borderRadius: "50%", background: color, title: color }),
  };

  return (
    <div style={s.card}>
      <div style={s.title}>🎨 Theme Context <span style={s.tag(theme.warning)}>ThemeContext</span></div>
      <div style={s.themeGrid}>
        {availableThemes.map(name => (
          <button key={name} style={s.themeBtn(name)} onClick={() => setTheme(name)}>
            {name === "dark" ? "🌙" : name === "light" ? "☀️" : "🌊"} {name}
          </button>
        ))}
      </div>
      <button style={s.toggleBtn} onClick={toggleTheme}>⚡ Toggle Dark / Light</button>
      <div style={s.swatch}>
        {[theme.primary, theme.success, theme.warning, theme.danger, theme.accent, theme.surface2].map((c, i) => (
          <div key={i} style={s.dot(c)} title={c} />
        ))}
        <span style={{ color: theme.textMuted, fontSize: "0.75rem", alignSelf: "center" }}>Active palette</span>
      </div>
    </div>
  );
};

export default ThemePanel;
