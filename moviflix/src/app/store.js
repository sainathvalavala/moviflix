import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { productsApi } from "../services/productsAp";
import filterReducer from '../features/filter/filterSlice'
import cartReducer from "../features/cart/cartSlice";

export const store = configureStore({
  reducer: {
    filter: filterReducer,
    cart:cartReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});

setupListeners(store.dispatch);
