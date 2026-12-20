import { createContext, useContext, useState, type ReactNode } from "react";
import { type CartItem, type MenuItem } from "../types";

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subTotal: number;
  addItem(item: MenuItem): void;
  removeItem(menuItemId: number): void;
  updateQuantity(menuItemId: number, change: number): void;
  clearCart(): void;
}

interface CartProviderProps {
  children: ReactNode;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);
  const totalItems = items.reduce((sum, cartItem) => sum + cartItem.quantity, 0);
  const subTotal = items.reduce((sum, cartItem) => sum + parseFloat(cartItem.item.price) * cartItem.quantity, 0);

  const value: CartContextValue = {
    items,
    totalItems,
    subTotal,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  function addItem(item: MenuItem) {
    // Uses the latest state in case another item state gets updated before function finishes
    setItems((prev) => {
      const existing = prev.find((cartItem) => cartItem.item.id === item.id);

      if (existing) {
        return prev.map((cartItem) =>
          cartItem.item.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
        );
      }

      return [...prev, { item, quantity: 1 }];
    });
  }

  function removeItem(menuItemId: number) {
    setItems((prev) => prev.filter((cartItem) => cartItem.item.id !== menuItemId));
  }

  function updateQuantity(menuItemId: number, change: number) {
    setItems((prev) =>
      prev.map((cartItem) =>
        cartItem.item.id === menuItemId ? { ...cartItem, quantity: cartItem.quantity + change } : cartItem,
      )
      .filter((cartItem) => cartItem.quantity > 0)
    );
  }

  function clearCart() {
    setItems([]);
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside a CartProvider");
  return ctx;
}