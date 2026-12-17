import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CartProductItem {
  id: string;
  title: string;
  brand?: string;
  price: number;
  originalPrice?: number;
  image: string;
  href: string;
  variantName?: string;
  quantity: number;
}

interface CartState {
  items: CartProductItem[];
  drawerOpen: boolean;
}

const initialState: CartState = {
  items: [],
  drawerOpen: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart: (state, action: PayloadAction<CartProductItem[]>) => {
      state.items = action.payload;
    },
    addCartItem: (
      state,
      action: PayloadAction<Omit<CartProductItem, "quantity"> & { quantity?: number }>,
    ) => {
      const qty = action.payload.quantity ?? 1;
      const existing = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          item.variantName === action.payload.variantName,
      );
      if (existing) {
        existing.quantity += qty;
      } else {
        state.items.push({ ...action.payload, quantity: qty });
      }
    },
    updateCartItemQuantity: (
      state,
      action: PayloadAction<{ id: string; variantName?: string; delta: number }>,
    ) => {
      const target = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          item.variantName === action.payload.variantName,
      );
      if (!target) return;
      target.quantity += action.payload.delta;
      if (target.quantity <= 0) {
        state.items = state.items.filter((item) => item !== target);
      }
    },
    removeCartItem: (
      state,
      action: PayloadAction<{ id: string; variantName?: string }>,
    ) => {
      state.items = state.items.filter(
        (item) =>
          !(
            item.id === action.payload.id &&
            item.variantName === action.payload.variantName
          ),
      );
    },
    clearCart: (state) => {
      state.items = [];
    },
    setCartDrawerOpen: (state, action: PayloadAction<boolean>) => {
      state.drawerOpen = action.payload;
    },
    toggleCartDrawer: (state) => {
      state.drawerOpen = !state.drawerOpen;
    },
  },
});

export const {
  hydrateCart,
  addCartItem,
  updateCartItemQuantity,
  removeCartItem,
  clearCart,
  setCartDrawerOpen,
  toggleCartDrawer,
} = cartSlice.actions;

export default cartSlice.reducer;
