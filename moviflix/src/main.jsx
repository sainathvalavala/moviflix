import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Products from "./features/products/Products.jsx";
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./features/Home/Home.jsx";
import ProducDetails from "./features/products/ProducDetails.jsx";
import Cart from "./features/cart/Cart.jsx";
import Gadgets from "./features/gadgets/Gadgets.jsx";
import Todos from "./features/todos/todos.jsx";

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/gadgets",
        element: <Gadgets />,
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/products/:id",
        element: <ProducDetails />,
      },
      {
        path: "/cart",
        element: <Cart></Cart>,
      },
      {
        path: "/todos",
        element: <Todos></Todos>,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
