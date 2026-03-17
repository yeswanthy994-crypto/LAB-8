import React from "react";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";
import { RenderLogProvider } from "./context/RenderLogContext";

import Navbar from "./components/Navbar";
import AuthPanel from "./components/AuthPanel";
import ThemePanel from "./components/ThemePanel";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";
import RenderLog from "./components/RenderLog";
import UserProfile from "./components/UserProfile";

// Inner layout reads theme for background
const AppLayout = () => {
  const { theme } = useTheme();

  const s = {
    app: { minHeight: "100vh", background: theme.bg, color: theme.text },
    header: { background: theme.surface, borderBottom: `1px solid ${theme.border}`, padding: "20px 24px" },
    headerTitle: { color: theme.primary, fontSize: "1.5rem", fontWeight: "800" },
    headerSub: { color: theme.textMuted, fontSize: "0.9rem", marginTop: "4px" },
    badges: { display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" },
    badge: (color) => ({ background: color + "22", color, padding: "3px 10px", borderRadius: "10px", fontSize: "0.75rem", fontWeight: "600", border: `1px solid ${color}44` }),
    main: { maxWidth: "1300px", margin: "0 auto", padding: "24px" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" },
    fullWidth: { gridColumn: "1 / -1" },
    sectionLabel: { color: theme.textMuted, fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px", marginTop: "4px" },
  };

  return (
    <div style={s.app}>
      <Navbar />
      <div style={s.header}>
        <div style={s.headerTitle}>⚛️ React Context API — Global State Management</div>
        <div style={s.headerSub}>Demonstrating multiple independent contexts, useContext, and re-render behavior</div>
        <div style={s.badges}>
          {["AuthContext", "ThemeContext", "CartContext", "RenderLogContext"].map((c, i) => (
            <span key={c} style={s.badge([theme.accent, theme.warning, theme.success, theme.danger][i])}>{c}</span>
          ))}
        </div>
      </div>

      <div style={s.main}>
        <div style={s.grid}>

          {/* Row 1: Controls */}
          <div>
            <div style={s.sectionLabel}>🔐 Authentication Context</div>
            <AuthPanel />
          </div>
          <div>
            <div style={s.sectionLabel}>🎨 Theme Context</div>
            <ThemePanel />
          </div>
          <div>
            <div style={s.sectionLabel}>🧩 Multi-Context Consumer (nested, no prop drilling)</div>
            <UserProfile />
          </div>

          {/* Row 2: Cart */}
          <div>
            <div style={s.sectionLabel}>🛍️ Cart Context — Add Items</div>
            <ProductList />
          </div>
          <div style={{ gridColumn: "span 2" }}>
            <div style={s.sectionLabel}>🛒 Cart Context — Summary</div>
            <CartPanel />
          </div>

          {/* Row 3: Re-render Log */}
          <div style={s.fullWidth}>
            <div style={s.sectionLabel}>📊 Re-render Observer</div>
            <RenderLog />
          </div>

        </div>
      </div>
    </div>
  );
};

// Provider tree — each context is independent
function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <RenderLogProvider>
            <AppLayout />
          </RenderLogProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
