import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Layout
import Layout from "./components/Layout/Layout";

// Pages
import Home from "./components/Home/Home";
import Products from "./components/Products/Products";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Checkout/Checkout";
import Payment from "./components/Payment/Payment";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import WishList from "./components/WishList/WishList";
import Brands from "./components/Brands/Brands";
import Categories from "./components/Categories/Categories";
import NotFound from "./components/NotFound/NotFound";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

// Contexts
import UserContextProvider from "./context/UserContext";
import CartContextProvider from "./context/CartContext";
import WishListContextProvider from "./context/WishListContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/home" /> },
      {
        path: "home",
        element: <ProtectedRoute><Home /></ProtectedRoute>,
      },
      {
        path: "products",
        element: <ProtectedRoute><Products /></ProtectedRoute>,
      },
      {
        path: "product/:id",
        element: <ProtectedRoute><ProductDetails /></ProtectedRoute>,
      },
      {
        path: "cart",
        element: <ProtectedRoute><Cart /></ProtectedRoute>,
      },
      {
        path: "checkout",
        element: <ProtectedRoute><Checkout /></ProtectedRoute>,
      },
      {
        path: "allorders",
        element: <ProtectedRoute><Payment /></ProtectedRoute>,
      },
      {
        path: "wishlist",
        element: <ProtectedRoute><WishList /></ProtectedRoute>,
      },
      {
        path: "brands",
        element: <ProtectedRoute><Brands /></ProtectedRoute>,
      },
      {
        path: "categories",
        element: <ProtectedRoute><Categories /></ProtectedRoute>,
      },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return (
    <UserContextProvider>
      <CartContextProvider>
        <WishListContextProvider>
          <RouterProvider router={router} />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: "#fff",
                color: "#333",
                boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                borderRadius: "12px",
                fontSize: "0.9rem",
              },
              success: {
                iconTheme: { primary: "#0aad0a", secondary: "#fff" },
              },
            }}
          />
        </WishListContextProvider>
      </CartContextProvider>
    </UserContextProvider>
  );
}

export default App;
