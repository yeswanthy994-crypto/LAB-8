import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useRenderLog } from "../context/RenderLogContext";

const AuthPanel = () => {
  const { user, isLoggedIn, login, logout } = useAuth();
  const { theme } = useTheme();
  const { log } = useRenderLog();
  const [name, setName] = useState("Alex");
  const [role, setRole] = useState("Student");

  useEffect(() => { log("AuthPanel", "AuthContext changed"); });

  const s = {
    card: { background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: "12px", padding: "20px" },
    title: { color: theme.primary, fontWeight: "700", fontSize: "1rem", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" },
    label: { color: theme.textMuted, fontSize: "0.8rem", display: "block", marginBottom: "4px" },
    input: { background: theme.surface2, border: `1px solid ${theme.border}`, color: theme.text, padding: "8px 12px", borderRadius: "6px", width: "100%", fontSize: "0.9rem", outline: "none" },
    select: { background: theme.surface2, border: `1px solid ${theme.border}`, color: theme.text, padding: "8px 12px", borderRadius: "6px", width: "100%", fontSize: "0.9rem" },
    btn: { background: theme.primary, color: theme.bg, border: "none", borderRadius: "6px", padding: "10px 20px", fontWeight: "bold", cursor: "pointer", width: "100%", fontSize: "0.9rem" },
    logoutBtn: { background: theme.danger, color: "#fff", border: "none", borderRadius: "6px", padding: "10px 20px", fontWeight: "bold", cursor: "pointer", width: "100%", fontSize: "0.9rem" },
    info: { background: theme.surface2, borderRadius: "8px", padding: "12px", marginBottom: "12px", fontSize: "0.85rem" },
    row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "12px" },
    tag: (color) => ({ background: color + "22", color, padding: "2px 8px", borderRadius: "10px", fontSize: "0.75rem", fontWeight: "600" }),
  };

  return (
    <div style={s.card}>
      <div style={s.title}>🔐 Auth Context <span style={s.tag(theme.accent)}>AuthContext</span></div>

      {isLoggedIn ? (
        <>
          <div style={s.info}>
            <div style={{ color: theme.textMuted, marginBottom: "6px" }}>Logged in as:</div>
            <div style={{ color: theme.text, fontWeight: "600" }}>{user.name}</div>
            <div style={{ color: theme.textMuted, fontSize: "0.8rem" }}>Role: {user.role} · Since {user.loginTime}</div>
          </div>
          <button style={s.logoutBtn} onClick={logout}>🚪 Logout</button>
        </>
      ) : (
        <>
          <div style={s.row}>
            <div>
              <label style={s.label}>Name</label>
              <input style={s.input} value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div>
              <label style={s.label}>Role</label>
              <select style={s.select} value={role} onChange={e => setRole(e.target.value)}>
                <option>Student</option>
                <option>Teacher</option>
                <option>Admin</option>
              </select>
            </div>
          </div>
          <button style={s.btn} onClick={() => login(name, role)}>🚀 Login</button>
        </>
      )}
    </div>
  );
};

export default AuthPanel;
