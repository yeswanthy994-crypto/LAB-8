import React, { useEffect, memo } from "react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useRenderLog } from "../context/RenderLogContext";

const PRODUCTS = [
  { id: 1, name: "React Masterclass", price: 49, emoji: "⚛️" },
  { id: 2, name: "Node.js Pro", price: 39, emoji: "🟢" },
  { id: 3, name: "TypeScript Guide", price: 29, emoji: "🔷" },
  { id: 4, name: "CSS Layouts", price: 19, emoji: "🎨" },
  { id: 5, name: "System Design", price: 59, emoji: "🏗️" },
  { id: 6, name: "Algorithms", price: 35, emoji: "📊" },
];

// ProductCard is memoized — only re-renders if its own props change
const ProductCard = memo(({ product, onAdd, theme }) => {
  const s = {
    card: { background: theme.surface2, borderRadius: "8px", padding: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", border: `1px solid ${theme.border}` },
    name: { color: theme.text, fontWeight: "600", fontSize: "0.9rem" },
    price: { color: theme.success, fontSize: "0.85rem" },
    btn: { background: theme.primary, color: theme.bg, border: "none", borderRadius: "6px", padding: "6px 14px", cursor: "pointer", fontWeight: "bold", fontSize: "0.8rem" },
  };
  return (
    <div style={s.card}>
      <span style={{ fontSize: "1.4rem" }}>{product.emoji}</span>
      <div style={{ flex: 1, marginLeft: "10px" }}>
        <div style={s.name}>{product.name}</div>
        <div style={s.price}>${product.price}</div>
      </div>
      <button style={s.btn} onClick={() => onAdd(product)}>+ Add</button>
    </div>
  );
});

const ProductList = () => {
  const { addItem } = useCart();
  const { theme } = useTheme();
  const { isLoggedIn } = useAuth();
  const { log } = useRenderLog();

  useEffect(() => { log("ProductList", "Cart/Theme/Auth context changed"); });

  const s = {
    card: { background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: "12px", padding: "20px" },
    title: { color: theme.primary, fontWeight: "700", fontSize: "1rem", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" },
    tag: (color) => ({ background: color + "22", color, padding: "2px 8px", borderRadius: "10px", fontSize: "0.75rem", fontWeight: "600" }),
    grid: { display: "grid", gap: "8px" },
    notice: { background: theme.warning + "22", color: theme.warning, borderRadius: "8px", padding: "10px 14px", fontSize: "0.85rem", marginBottom: "12px" },
  };

  return (
    <div style={s.card}>
      <div style={s.title}>🛒 Cart Context <span style={s.tag(theme.success)}>CartContext</span></div>
      {!isLoggedIn && <div style={s.notice}>⚠ Login to proceed to checkout</div>}
      <div style={s.grid}>
        {PRODUCTS.map(p => (
          <ProductCard key={p.id} product={p} onAdd={addItem} theme={theme} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
