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

import { CART_STORAGE_KEY, getProduct, type Product } from "@/lib/products";

export interface CartItem {
  slug: string;
  qty: number;
}

export interface CartLine extends CartItem {
  product: Product;
  lineTotal: number;
}

type CartAction =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; slug: string; qty: number }
  | { type: "setQty"; slug: string; qty: number }
  | { type: "remove"; slug: string }
  | { type: "clear" };

const MAX_QTY = 20;

function sanitize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const out: CartItem[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const slug = (entry as { slug?: unknown }).slug;
    const qty = (entry as { qty?: unknown }).qty;
    if (typeof slug !== "string" || !getProduct(slug)) continue;
    if (typeof qty !== "number" || !Number.isFinite(qty)) continue;
    const clean = Math.max(1, Math.min(MAX_QTY, Math.floor(qty)));
    if (!out.some((item) => item.slug === slug)) out.push({ slug, qty: clean });
  }
  return out;
}

function reducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "hydrate":
      return action.items;
    case "add": {
      const existing = items.find((item) => item.slug === action.slug);
      if (existing) {
        return items.map((item) =>
          item.slug === action.slug
            ? { ...item, qty: Math.min(MAX_QTY, item.qty + action.qty) }
            : item,
        );
      }
      return [
        ...items,
        { slug: action.slug, qty: Math.min(MAX_QTY, action.qty) },
      ];
    }
    case "setQty":
      return items
        .map((item) =>
          item.slug === action.slug
            ? { ...item, qty: Math.max(0, Math.min(MAX_QTY, action.qty)) }
            : item,
        )
        .filter((item) => item.qty > 0);
    case "remove":
      return items.filter((item) => item.slug !== action.slug);
    case "clear":
      return [];
  }
}

interface CartContextValue {
  items: CartItem[];
  lines: CartLine[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const loadedOnce = useRef(false);

  // Carga desde localStorage una sola vez, después de montar (sin mismatch SSR).
  useEffect(() => {
    if (loadedOnce.current) return;
    loadedOnce.current = true;
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      dispatch({ type: "hydrate", items: sanitize(raw ? JSON.parse(raw) : []) });
    } catch {
      dispatch({ type: "hydrate", items: [] });
    }
    setHydrated(true);
  }, []);

  // Persiste sólo después de la hidratación (evita pisar el carrito guardado).
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage lleno o bloqueado: el carrito sigue funcionando en memoria.
    }
  }, [items, hydrated]);

  const add = useCallback((slug: string, qty = 1) => {
    if (!getProduct(slug)) return;
    dispatch({ type: "add", slug, qty });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    dispatch({ type: "setQty", slug, qty });
  }, []);

  const remove = useCallback((slug: string) => {
    dispatch({ type: "remove", slug });
  }, []);

  const clear = useCallback(() => dispatch({ type: "clear" }), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const lines: CartLine[] = items.flatMap((item) => {
      const product = getProduct(item.slug);
      if (!product) return [];
      return [
        {
          ...item,
          product,
          lineTotal: product.price * item.qty,
        },
      ];
    });
    return {
      items,
      lines,
      count: items.reduce((total, item) => total + item.qty, 0),
      subtotal: lines.reduce((total, line) => total + line.lineTotal, 0),
      hydrated,
      isOpen,
      openCart,
      closeCart,
      add,
      setQty,
      remove,
      clear,
    };
  }, [
    items,
    hydrated,
    isOpen,
    openCart,
    closeCart,
    add,
    setQty,
    remove,
    clear,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>.");
  return ctx;
}
