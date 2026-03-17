import React, { useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useRenderLog } from "../context/RenderLogContext";

const CartPanel = () => {
  const { items, removeItem, updateQty, clearCart, totalItems, totalPrice } = useCart();
  const { theme } = useTheme();
  const { isLoggedIn } = useAuth();
  const { log } = useRenderLog();

  useEffect(() => { log("CartPanel", "CartContext changed"); });

  const s = {
    card: { background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: "12px", padding: "20px" },
    title: { color: theme.primary, fontWeight: "700", fontSize: "1rem", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" },
    tag: (color) => ({ background: color + "22", color, padding: "2px 8px", borderRadius: "10px", fontSize: "0.75rem", fontWeight: "600" }),
    empty: { color: theme.textMuted, textAlign: "center", padding: "20px", fontSize: "0.9rem" },
    item: { background: theme.surface2, borderRadius: "8px", padding: "10px 14px", marginBottom: "8px", display: "flex", justifyContent: "space-between", alignItems: "center", border: `1px solid ${theme.border}` },
    itemName: { color: theme.text, fontWeight: "500", fontSize: "0.85rem" },
    itemPrice: { color: theme.success, fontSize: "0.8rem" },
    qtyBtn: { background: theme.surface, border: `1px solid ${theme.border}`, color: theme.text, width: "24px", height: "24px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "0.9rem" },
    qty: { color: theme.text, minWidth: "24px", textAlign: "center", fontSize: "0.9rem" },
    removeBtn: { background: "transparent", border: "none", color: theme.danger, cursor: "pointer", fontSize: "1rem" },
    footer: { borderTop: `1px solid ${theme.border}`, marginTop: "12px", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" },
    total: { color: theme.text, fontWeight: "700", fontSize: "1rem" },
    clearBtn: { background: theme.danger + "22", color: theme.danger, border: `1px solid ${theme.danger}`, borderRadius: "6px", padding: "6px 14px", cursor: "pointer", fontSize: "0.8rem", fontWeight: "600" },
    checkoutBtn: { background: isLoggedIn ? theme.success : theme.border, color: isLoggedIn ? "#fff" : theme.textMuted, border: "none", borderRadius: "6px", padding: "8px 16px", cursor: isLoggedIn ? "pointer" : "not-allowed", fontWeight: "bold", fontSize: "0.85rem", marginTop: "8px", width: "100%" },
  };

  return (
    <div style={s.card}>
      <div style={s.title}>
        🛍️ Cart Summary
        <span style={s.tag(theme.success)}>CartContext</span>
        {totalItems > 0 && <span style={{ ...s.tag(theme.primary), marginLeft: "auto" }}>{totalItems} items</span>}
      </div>

      {items.length === 0 ? (
        <div style={s.empty}>🛒 Cart is empty<br /><span style={{ fontSize: "0.75rem" }}>Add products from the list →</span></div>
      ) : (
        <>
          {items.map(item => (
            <div key={item.id} style={s.item}>
              <div>
                <div style={s.itemName}>{item.emoji} {item.name}</div>
                <div style={s.itemPrice}>${item.price} × {item.qty} = ${(item.price * item.qty).toFixed(2)}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <button style={s.qtyBtn} onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                <span style={s.qty}>{item.qty}</span>
                <button style={s.qtyBtn} onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                <button style={s.removeBtn} onClick={() => removeItem(item.id)}>✕</button>
              </div>
            </div>
          ))}
          <div style={s.footer}>
            <span style={s.total}>Total: ${totalPrice}</span>
            <button style={s.clearBtn} onClick={clearCart}>Clear Cart</button>
          </div>
          <button style={s.checkoutBtn} disabled={!isLoggedIn}>
            {isLoggedIn ? "✅ Checkout" : "🔐 Login to Checkout"}
          </button>
        </>
      )}
    </div>
  );
};

export default CartPanel;
