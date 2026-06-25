import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "slick-carousel/slick/slick.css";
import {
  BrowserRouter,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "slick-carousel/slick/slick-theme.css";
import ProductList from "./product-listing/ProductList.jsx";
import AnimiDolor from "./featured-listing/AnimiDolor";
import Blog from "./Bloglisting/Blog";
import Login from "./Login";
import Error from "./lost-password/Error";
import Wishlist from "./Wishlist";
import CartPage from "./CartPage";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import store from "./redux/store";
import Cart from "./Cart"
import SellingCard from "./SellingCard"
import Checkout from "./Checkout"
import ProductGallery from "./featured-listing/ProductGallery"

let router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/products",
    Component: ProductList,
  },
  {
    path: "/Animi",
    Component: AnimiDolor,
  },
  {
    path: "/Blogs",
    Component: Blog,
  },
  {
    path: "/Login",
    Component: Login,
  },
  {
    path: "/error",
    Component: Error,
  },
  {
    path: "/wishlist",
    Component: Wishlist,
  },
  {
    path: "/blog",
    Component: Blog,
  },
  {
    path: "/cart",
    Component: Cart
  },
  {
    path: "/card",
    Component: SellingCard
  },
  {
    path: "/checkout",
    Component: Checkout
  },
  {
  path: "/gallery/:id",
  Component: ProductGallery
}
  
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />,
    </Provider>
  </StrictMode>,
);
