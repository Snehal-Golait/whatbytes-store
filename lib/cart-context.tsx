"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";

export interface CartItem {
  id: string;
  quantity: number;
}

type Action =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; id: string; quantity: number }
  | { type: "setQty"; id: string; quantity: number }
  | { type: "remove"; id: string }
  | { type: "clear" };

const STORAGE_KEY = "whatbytes-cart";

function reducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case "hydrate":
      return action.items;
    case "add": {
      const existing = state.find((i) => i.id === action.id);
      if (existing)
        return state.map((i) => (i.id === action.id ? { ...i, quantity: Math.min(99, i.quantity + action.quantity) } : i));
      return [...state, { id: action.id, quantity: action.quantity }];
    }
    case "setQty":
      if (action.quantity <= 0) return state.filter((i) => i.id !== action.id);
      return state.map((i) => (i.id === action.id ? { ...i, quantity: Math.min(99, action.quantity) } : i));
    case "remove":
      return state.filter((i) => i.id !== action.id);
    case "clear":
      return [];
  }
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  ready: boolean;
  addItem: (id: string, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [ready, setReady] = useState(false);

  // Load from localStorage once on the client (avoids hydration mismatch)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed))
          dispatch({
            type: "hydrate",
            items: parsed.filter((i) => i && typeof i.id === "string" && Number.isInteger(i.quantity) && i.quantity > 0),
          });
      }
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  // Persist on every change after hydration
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable */
    }
  }, [items, ready]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      ready,
      count: items.reduce((n, i) => n + i.quantity, 0),
      addItem: (id, quantity = 1) => dispatch({ type: "add", id, quantity }),
      setQuantity: (id, quantity) => dispatch({ type: "setQty", id, quantity }),
      removeItem: (id) => dispatch({ type: "remove", id }),
      clear: () => dispatch({ type: "clear" }),
    }),
    [items, ready],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
