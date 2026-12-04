import { persistentAtom } from "@nanostores/persistent";
import { computed } from "nanostores";
import { getProductImage } from "../utils/resolveImage";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  thumbnail: string;
};

export const cartItems = persistentAtom<CartItem[]>("shopping-cart", [], {
  encode: JSON.stringify,
  decode: JSON.parse,
});

// Add an item
export function addToCart(product: Omit<CartItem, "quantity">) {
  const reslovedThumbnail = getProductImage(product.thumbnail);
  if (!reslovedThumbnail) return;

  const currentCart = cartItems.get();

  const existingItem = currentCart.find((item) => item.id === product.id);

  if (existingItem) {
    cartItems.set(
      currentCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  } else {
    cartItems.set([
      ...currentCart,
      { ...product, thumbnail: reslovedThumbnail, quantity: 1 },
    ]);
  }
}

// Remove an item
export function removeFromCart(id: string) {
  cartItems.set(cartItems.get().filter((item) => item.id !== id));
}

// Update quantity
export function updateQuantity(id: string, quantity: number) {
  if (!Number.isInteger(quantity) || quantity < 1) return;

  cartItems.set(
    cartItems
      .get()
      .map((item) => (item.id === id ? { ...item, quantity } : item)),
  );
}

// Clear cart
export function clearCart() {
  cartItems.set([]);
}

// Derived state
export const cartCount = computed(cartItems, (items) =>
  items.reduce((total, item) => total + item.quantity, 0),
);

export const cartTotal = computed(cartItems, (items) =>
  items.reduce((total, item) => total + item.price * item.quantity, 0),
);
