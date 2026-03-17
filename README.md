# React Context API — Global State Management

A complete React application demonstrating the Context API with multiple independent contexts, `useContext`, provider nesting, and re-render behavior tracking.

## 🚀 Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── context/
│   ├── AuthContext.js         # User login/logout state
│   ├── ThemeContext.js        # Dark/Light/Solarized themes
│   ├── CartContext.js         # Shopping cart state
│   └── RenderLogContext.js    # Re-render observer
├── components/
│   ├── Navbar.js              # Consumes Auth + Theme + Cart
│   ├── AuthPanel.js           # Login/logout UI
│   ├── ThemePanel.js          # Theme switcher
│   ├── ProductList.js         # Add items to cart (memo on cards)
│   ├── CartPanel.js           # Cart summary + checkout
│   ├── UserProfile.js         # Deeply nested multi-context consumer
│   └── RenderLog.js           # Live re-render log display
└── App.js                     # Provider tree + layout
```

---

## ✅ Skills Demonstrated

### 1. Creating Context
- `createContext()` for AuthContext, ThemeContext, CartContext, RenderLogContext
- Each context has its own Provider component
- Custom hooks (`useAuth`, `useTheme`, `useCart`) for clean consumption + error boundaries

### 2. Providing Context
- Provider tree in `App.js`: `ThemeProvider > AuthProvider > CartProvider > RenderLogProvider`
- `useMemo` on derived values (cart summary, theme palette) to avoid unnecessary re-renders
- `useCallback` on state updater functions for stability

### 3. Consuming Context (`useContext`)
- `Navbar` consumes all 3 main contexts
- `UserProfile` is a deeply nested consumer — no prop drilling needed
- Every component uses the custom hook pattern

### 4. Updating Global State from Child Components
- `AuthPanel` calls `login()` / `logout()` from AuthContext
- `ProductList` calls `addItem()` from CartContext
- `CartPanel` calls `removeItem()`, `updateQty()`, `clearCart()`
- `ThemePanel` calls `setTheme()` / `toggleTheme()`

### 5. Re-render Behavior
- `RenderLog` panel shows **which components re-rendered** and **why** in real time
- Changing Theme only re-renders ThemeContext consumers
- Updating Cart only re-renders CartContext consumers
- Independent context updates = isolated re-renders

### 6. Multiple Independent Contexts
- Auth, Theme, and Cart are fully independent
- Updating one does NOT cause consumers of another to re-render
- `React.memo` on `ProductCard` prevents re-renders when parent re-renders

---

## 🔬 Experiments to Try

1. **Toggle theme** → Watch only ThemeContext consumers in the render log
2. **Add items to cart** → Watch only CartContext consumers re-render
3. **Login/Logout** → Watch AuthContext consumers react
4. **Observe UserProfile** → All 3 context values shown without any prop passing
