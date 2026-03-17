import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { useRenderLog } from "../context/RenderLogContext";

// Deeply nested consumer — no props needed, reads from context directly
const UserProfile = () => {
  const { user, isLoggedIn } = useAuth();
  const { theme, themeName } = useTheme();
  const { totalItems, totalPrice } = useCart();
  const { log } = useRenderLog();

  useEffect(() => { log("UserProfile", "Auth/Theme/Cart context changed"); });

  const s = {
    card: { background: theme.surface, border: `2px dashed ${theme.accent}`, borderRadius: "12px", padding: "20px" },
    title: { color: theme.accent, fontWeight: "700", fontSize: "1rem", marginBottom: "12px" },
    tag: (color) => ({ background: color + "22", color, padding: "2px 8px", borderRadius: "10px", fontSize: "0.75rem", fontWeight: "600" }),
    row: { display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${theme.border}`, fontSize: "0.85rem" },
    label: { color: theme.textMuted },
    value: { color: theme.text, fontWeight: "600" },
    explanation: { background: theme.surface2, borderRadius: "8px", padding: "12px", marginTop: "12px", fontSize: "0.78rem", color: theme.textMuted, lineHeight: "1.7" },
    code: { background: theme.bg, color: theme.primary, padding: "1px 5px", borderRadius: "4px", fontFamily: "monospace", fontSize: "0.8rem" },
  };

  return (
    <div style={s.card}>
      <div style={s.title}>
        🧩 Nested Consumer (No Prop Drilling)
        <span style={{ ...s.tag(theme.accent), marginLeft: "8px" }}>3 Contexts</span>
      </div>

      <div style={s.row}><span style={s.label}>Login status</span><span style={s.value}>{isLoggedIn ? `✅ ${user.name}` : "❌ Guest"}</span></div>
      <div style={s.row}><span style={s.label}>Role</span><span style={s.value}>{isLoggedIn ? user.role : "—"}</span></div>
      <div style={s.row}><span style={s.label}>Active theme</span><span style={s.value}>🎨 {themeName}</span></div>
      <div style={s.row}><span style={s.label}>Cart items</span><span style={s.value}>{totalItems} items</span></div>
      <div style={s.row}><span style={s.label}>Cart total</span><span style={{ ...s.value, color: theme.success }}>${totalPrice}</span></div>

      <div style={s.explanation}>
        📌 <strong>No prop drilling!</strong> This component is deeply nested but reads from
        <span style={s.code}>AuthContext</span>, <span style={s.code}>ThemeContext</span>, and
        <span style={s.code}>CartContext</span> directly via <span style={s.code}>useContext()</span>.
        No parent needed to pass values down.
      </div>
    </div>
  );
};

export default UserProfile;
