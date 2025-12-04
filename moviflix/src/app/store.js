import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { productsApi } from "../services/productsAp";
import filterReducer from "../features/filter/filterSlice";
import cartReducer from "../features/cart/cartSlice";
import { gadgetsApi } from "../services/gadgetsApi";
import { todosApi } from "../services/todoaApi";

export const store = configureStore({
  reducer: {
    filter: filterReducer,
    cart: cartReducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [gadgetsApi.reducerPath]: gadgetsApi.reducer,
    [todosApi.reducerPath]:todosApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productsApi.middleware,
      gadgetsApi.middleware,
      todosApi.middleware
    ),
});

setupListeners(store.dispatch);
