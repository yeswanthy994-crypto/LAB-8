import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { useRenderLog } from "../context/RenderLogContext";

const Navbar = () => {
  const { user, isLoggedIn, logout } = useAuth();
  const { theme, toggleTheme, themeName } = useTheme();
  const { totalItems } = useCart();
  const { log } = useRenderLog();

  useEffect(() => { log("Navbar", "Auth/Theme/Cart context changed"); });

  const s = {
    nav: { background: theme.surface, borderBottom: `1px solid ${theme.border}`, padding: "12px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 },
    brand: { color: theme.primary, fontWeight: "bold", fontSize: "1.2rem" },
    right: { display: "flex", gap: "12px", alignItems: "center" },
    badge: { background: theme.primary, color: theme.bg, borderRadius: "50%", width: "20px", height: "20px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: "bold", marginLeft: "4px" },
    btn: { background: "transparent", border: `1px solid ${theme.border}`, color: theme.text, padding: "6px 14px", borderRadius: "6px", cursor: "pointer", fontSize: "0.85rem" },
    userChip: { background: theme.surface2, color: theme.text, padding: "4px 12px", borderRadius: "20px", fontSize: "0.85rem" },
    themeIcon: { cursor: "pointer", fontSize: "1.2rem", background: "none", border: "none" },
  };

  return (
    <nav style={s.nav}>
      <span style={s.brand}>⚛ ContextDemo</span>
      <div style={s.right}>
        <button style={s.themeIcon} onClick={toggleTheme} title="Toggle theme">
          {themeName === "dark" ? "🌙" : "☀️"}
        </button>
        <span style={{ color: theme.textMuted, fontSize: "0.85rem" }}>
          🛒 Cart <span style={s.badge}>{totalItems}</span>
        </span>
        {isLoggedIn ? (
          <>
            <span style={s.userChip}>👤 {user.name} ({user.role})</span>
            <button style={s.btn} onClick={logout}>Logout</button>
          </>
        ) : (
          <span style={{ color: theme.textMuted, fontSize: "0.85rem" }}>Not logged in</span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
