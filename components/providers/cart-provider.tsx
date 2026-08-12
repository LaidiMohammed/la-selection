"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD"; product: Product; size: string; quantity: number }
  | { type: "REMOVE"; productId: string; size: string }
  | { type: "UPDATE_QTY"; productId: string; size: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; items: CartItem[] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find(
        (i) => i.product.id === action.product.id && i.size === action.size
      );
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === action.product.id && i.size === action.size
              ? { ...i, quantity: Math.min(i.quantity + action.quantity, 9) }
              : i
          ),
        };
      }
      return {
        items: [
          ...state.items,
          { product: action.product, size: action.size, quantity: action.quantity },
        ],
      };
    }
    case "REMOVE":
      return {
        items: state.items.filter(
          (i) => !(i.product.id === action.productId && i.size === action.size)
        ),
      };
    case "UPDATE_QTY":
      return {
        items: state.items
          .map((i) =>
            i.product.id === action.productId && i.size === action.size
              ? { ...i, quantity: Math.max(1, Math.min(action.quantity, 9)) }
              : i
          )
          .filter((i) => i.quantity > 0),
      };
    case "CLEAR":
      return { items: [] };
    case "HYDRATE":
      return { items: action.items };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, size: string, quantity?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  bounceKey: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "la-selection-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [isOpen, setIsOpen] = useState(false);
  const [bounceKey, setBounceKey] = useState(0);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { items: CartItem[] };
        if (Array.isArray(parsed.items)) {
          dispatch({ type: "HYDRATE", items: parsed.items });
        }
      }
    } catch {
      /* ignore corrupted storage */
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (hydrated.current) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: state.items }));
      } catch {
        /* storage full or unavailable */
      }
    }
  }, [state.items]);

  const addItem = useCallback((product: Product, size: string, quantity = 1) => {
    dispatch({ type: "ADD", product, size, quantity });
    setBounceKey((k) => k + 1);
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((productId: string, size: string) => {
    dispatch({ type: "REMOVE", productId, size });
  }, []);

  const updateQuantity = useCallback((productId: string, size: string, quantity: number) => {
    dispatch({ type: "UPDATE_QTY", productId, size, quantity });
  }, []);

  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const count = state.items.reduce((acc, i) => acc + i.quantity, 0);
    const subtotal = state.items.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
    return {
      items: state.items,
      count,
      subtotal,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      bounceKey,
    };
  }, [state.items, isOpen, openCart, closeCart, addItem, removeItem, updateQuantity, clearCart, bounceKey]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
