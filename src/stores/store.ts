import { SearchParams } from "@/types/product";
import { create } from "zustand";

interface State {
  activeDialog: "categories" | "locations" | "notifications" | null;
  openDialog: (name: "categories" | "locations" | "notifications") => void;
  closeDialog: () => void;

  // activeSubCategory: Record<number, { id: number; name: string } | undefined>;
  // setActiveSubCategory: (
  //   category: number,
  //   subCategoryId: number,
  //   subCategoryName: string,
  // ) => void;

  // filter: Record<number, SearchParams>;
  // setFilter: <K extends keyof SearchParams>(
  //   categoryId: number,
  //   attr: K,
  //   value: SearchParams[K],
  // ) => void;

  toast: string | null;
  openToast: (message: string) => void;

  checkoutUserId: number | null;
  checkoutItems: number[];
  setCheckoutData: (userId: number, items: number[]) => void;
  clearCheckout: () => void;
}

export const useStore = create<State>((set) => ({
  activeDialog: null,
  openDialog: (name) => set({ activeDialog: name }),
  closeDialog: () => set({ activeDialog: null }),

  // activeSubCategory: {},
  // setActiveSubCategory: (category, subCategoryId, subCategoryName) =>
  //   set((state) => ({
  //     activeSubCategory: {
  //       ...state.activeSubCategory,
  //       [category]: { id: subCategoryId, name: subCategoryName },
  //     },
  //   })),

  // filter: {},
  // setFilter: (categoryId, attr, value) =>
  //   set((state) => ({
  //     filter: {
  //       ...state.filter,
  //       [categoryId]: {
  //         ...state.filter[categoryId],
  //         [attr]: value,
  //       } as SearchParams,
  //     },
  //   })),

  toast: null,
  openToast: (message) => {
    set({ toast: message });
    setTimeout(() => {
      set({ toast: null });
    }, 3000);
  },

  checkoutUserId: null,
  checkoutItems: [],
  setCheckoutData: (userId, items) =>
    set({
      checkoutUserId: userId,
      checkoutItems: items,
    }),
  clearCheckout: () => set({ checkoutUserId: null, checkoutItems: [] }),
}));
