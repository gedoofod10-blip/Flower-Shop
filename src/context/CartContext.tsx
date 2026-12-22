import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";

/**
 * سلة المشتريات — تعمل بالكامل من الواجهة الأمامية.
 * localStorage يُستخدم فقط للاحتفاظ بالسلة بين الزيارات (وليس كمصدر للمنتجات).
 */

export interface CartItem {
  key: string;
  id: string;
  type: "product" | "package";
  name: string;
  image: string;
  /** null = السعر عند الطلب */
  unitPrice: number | null;
  qty: number;
  variant?: string;
  note?: string;
  path: string;
}

interface CartState {
  items: CartItem[];
  orderNote: string;
}

type CartAction =
  | { type: "add"; item: Omit<CartItem, "key" | "qty">; qty: number }
  | { type: "remove"; key: string }
  | { type: "qty"; key: string; qty: number }
  | { type: "note"; key: string; note: string }
  | { type: "orderNote"; note: string }
  | { type: "clear" }
  | { type: "hydrate"; state: CartState };

const STORAGE_KEY = "flower-shop-cart-v1";
const MAX_QTY = 99;

const clampQty = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n) || 1));

function makeKey(item: { id: string; type: string; variant?: string }) {
  return `${item.type}:${item.id}:${item.variant ?? ""}`;
}

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const key = makeKey(action.item);
      const existing = state.items.find((i) => i.key === key);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.key === key ? { ...i, qty: clampQty(i.qty + action.qty) } : i,
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.item, key, qty: clampQty(action.qty) }],
      };
    }
    case "remove":
      return { ...state, items: state.items.filter((i) => i.key !== action.key) };
    case "qty":
      return {
        ...state,
        items: state.items.map((i) =>
          i.key === action.key ? { ...i, qty: clampQty(action.qty) } : i,
        ),
      };
    case "note":
      return {
        ...state,
        items: state.items.map((i) =>
          i.key === action.key ? { ...i, note: action.note } : i,
        ),
      };
    case "orderNote":
      return { ...state, orderNote: action.note };
    case "clear":
      return { items: [], orderNote: "" };
    case "hydrate":
      return action.state;
    default:
      return state;
  }
}

function loadInitial(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [], orderNote: "" };
    const parsed = JSON.parse(raw) as Partial<CartState>;
    const items = Array.isArray(parsed.items)
      ? parsed.items.filter((i) => i && typeof i.key === "string" && typeof i.name === "string")
          .map((i) => ({ ...i, qty: clampQty(i.qty), unitPrice: typeof i.unitPrice === "number" ? i.unitPrice : null }))
      : [];
    return { items, orderNote: typeof parsed.orderNote === "string" ? parsed.orderNote : "" };
  } catch {
    return { items: [], orderNote: "" };
  }
}

interface CartContextValue {
  items: CartItem[];
  orderNote: string;
  count: number;
  subtotal: number;
  hasUnpriced: boolean;
  addItem: (item: Omit<CartItem, "key" | "qty">, qty?: number) => void;
  removeItem: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  setItemNote: (key: string, note: string) => void;
  setOrderNote: (note: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* التخزين غير متاح — تعمل السلة مؤقتًا */
    }
  }, [state]);

  const addItem = useCallback<CartContextValue["addItem"]>((item, qty = 1) => {
    dispatch({ type: "add", item, qty });
  }, []);
  const removeItem = useCallback((key: string) => dispatch({ type: "remove", key }), []);
  const setQty = useCallback((key: string, qty: number) => dispatch({ type: "qty", key, qty }), []);
  const setItemNote = useCallback(
    (key: string, note: string) => dispatch({ type: "note", key, note }),
    [],
  );
  const setOrderNote = useCallback((note: string) => dispatch({ type: "orderNote", note }), []);
  const clearCart = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo<CartContextValue>(() => {
    const count = state.items.reduce((s, i) => s + i.qty, 0);
    const subtotal = state.items.reduce(
      (s, i) => (i.unitPrice !== null ? s + i.unitPrice * i.qty : s),
      0,
    );
    const hasUnpriced = state.items.some((i) => i.unitPrice === null);
    return {
      items: state.items,
      orderNote: state.orderNote,
      count,
      subtotal,
      hasUnpriced,
      addItem,
      removeItem,
      setQty,
      setItemNote,
      setOrderNote,
      clearCart,
    };
  }, [state, addItem, removeItem, setQty, setItemNote, setOrderNote, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
