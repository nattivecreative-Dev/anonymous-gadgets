import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { products, type Product } from "@/data/catalog";

export type CartLine = { id: string; qty: number; variant?: string; color?: string };

type StoreState = {
  cart: CartLine[];
  saved: string[];
  wishlist: string[];
  compare: string[];
  recent: string[];
  searches: string[];
};

const empty: StoreState = { cart: [], saved: [], wishlist: [], compare: [], recent: [], searches: [] };
const KEY = "anon-gadgets-store-v1";

type StoreApi = StoreState & {
  addToCart: (id: string, qty?: number, opts?: { variant?: string; color?: string }) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  saveForLater: (id: string) => void;
  moveToCart: (id: string) => void;
  toggleWishlist: (id: string) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  trackView: (id: string) => void;
  trackSearch: (term: string) => void;
  clearSearches: () => void;
  cartCount: number;
  subtotal: number;
};

const StoreContext = createContext<StoreApi | null>(null);

const priceOf = (id: string) => products.find((p) => p.id === id)?.price ?? 0;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoreState>(empty);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setState({ ...empty, ...(JSON.parse(raw) as Partial<StoreState>) });
    } catch {
      /* ignore corrupted storage */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable */
    }
  }, [state]);

  const patch = useCallback(
    (fn: (prev: StoreState) => StoreState) => setState((prev) => fn(prev)),
    [],
  );

  const api = useMemo<StoreApi>(() => {
    const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? "Product";

    return {
      ...state,
      cartCount: state.cart.reduce((n, l) => n + l.qty, 0),
      subtotal: state.cart.reduce((n, l) => n + priceOf(l.id) * l.qty, 0),
      addToCart: (id, qty = 1, opts) => {
        patch((prev) => {
          const existing = prev.cart.find((l) => l.id === id);
          return {
            ...prev,
            cart: existing
              ? prev.cart.map((l) => (l.id === id ? { ...l, qty: l.qty + qty, ...opts } : l))
              : [...prev.cart, { id, qty, ...opts }],
          };
        });
        toast.success("Added to cart", { description: nameOf(id) });
      },
      setQty: (id, qty) =>
        patch((prev) => ({
          ...prev,
          cart: prev.cart
            .map((l) => (l.id === id ? { ...l, qty: Math.max(1, qty) } : l))
            .filter((l) => l.qty > 0),
        })),
      removeFromCart: (id) => {
        patch((prev) => ({ ...prev, cart: prev.cart.filter((l) => l.id !== id) }));
        toast("Removed from cart", { description: nameOf(id) });
      },
      saveForLater: (id) => {
        patch((prev) => ({
          ...prev,
          cart: prev.cart.filter((l) => l.id !== id),
          saved: prev.saved.includes(id) ? prev.saved : [...prev.saved, id],
        }));
        toast("Saved for later", { description: nameOf(id) });
      },
      moveToCart: (id) => {
        patch((prev) => ({
          ...prev,
          saved: prev.saved.filter((s) => s !== id),
          wishlist: prev.wishlist.filter((s) => s !== id),
          cart: prev.cart.find((l) => l.id === id)
            ? prev.cart.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))
            : [...prev.cart, { id, qty: 1 }],
        }));
        toast.success("Moved to cart", { description: nameOf(id) });
      },
      toggleWishlist: (id) => {
        let added = false;
        patch((prev) => {
          added = !prev.wishlist.includes(id);
          return {
            ...prev,
            wishlist: added ? [...prev.wishlist, id] : prev.wishlist.filter((w) => w !== id),
          };
        });
        toast(added ? "Added to wishlist" : "Removed from wishlist", { description: nameOf(id) });
      },
      toggleCompare: (id) => {
        let msg = "";
        patch((prev) => {
          if (prev.compare.includes(id)) {
            msg = "Removed from compare";
            return { ...prev, compare: prev.compare.filter((c) => c !== id) };
          }
          if (prev.compare.length >= 4) {
            msg = "Compare holds 4 products";
            return prev;
          }
          msg = "Added to compare";
          return { ...prev, compare: [...prev.compare, id] };
        });
        toast(msg, { description: nameOf(id) });
      },
      clearCompare: () => patch((prev) => ({ ...prev, compare: [] })),
      trackView: (id) =>
        patch((prev) =>
          prev.recent[0] === id
            ? prev
            : { ...prev, recent: [id, ...prev.recent.filter((r) => r !== id)].slice(0, 12) },
        ),
      trackSearch: (term) =>
        patch((prev) => {
          const t = term.trim();
          if (!t) return prev;
          return { ...prev, searches: [t, ...prev.searches.filter((s) => s !== t)].slice(0, 8) };
        }),
      clearSearches: () => patch((prev) => ({ ...prev, searches: [] })),
    };
  }, [state, patch]);

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export const productsFromIds = (ids: string[]): Product[] =>
  ids.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => Boolean(p));