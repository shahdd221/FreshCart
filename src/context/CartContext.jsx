import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { UserContext } from "./UserContext";
import toast from "react-hot-toast";

export let CartContext = createContext();

const BASE_URL = "https://ecommerce.routemisr.com";

export default function CartContextProvider({ children }) {
  const { userToken } = useContext(UserContext);
  const [cartCount, setCartCount] = useState(0);
  const [cartId, setCartId] = useState(null);

  const headers = { token: userToken };

  async function addToCart(productId) {
    try {
      const { data } = await axios.post(
        `${BASE_URL}/api/v1/cart`,
        { productId },
        { headers }
      );
      if (data.status === "success") {
        setCartCount(data.numOfCartItems);
        setCartId(data.data._id);
        toast.success("Product added to cart!");
        return data;
      }
    } catch (err) {
      toast.error("Failed to add product to cart");
      return null;
    }
  }

  async function getCartItems() {
    try {
      const { data } = await axios.get(`${BASE_URL}/api/v1/cart`, { headers });
      if (data.status === "success") {
        setCartCount(data.numOfCartItems);
        setCartId(data.data._id);
        return data;
      }
    } catch {
      return null;
    }
  }

  async function updateCartItem(productId, count) {
    try {
      const { data } = await axios.put(
        `${BASE_URL}/api/v1/cart/${productId}`,
        { count },
        { headers }
      );
      if (data.status === "success") {
        setCartCount(data.numOfCartItems);
        return data;
      }
    } catch {
      toast.error("Failed to update cart");
      return null;
    }
  }

  async function removeCartItem(productId) {
    try {
      const { data } = await axios.delete(
        `${BASE_URL}/api/v1/cart/${productId}`,
        { headers }
      );
      if (data.status === "success") {
        setCartCount(data.numOfCartItems);
        toast.success("Product removed from cart");
        return data;
      }
    } catch {
      toast.error("Failed to remove product");
      return null;
    }
  }

  async function clearCart() {
    try {
      const { data } = await axios.delete(`${BASE_URL}/api/v1/cart`, { headers });
      if (data.message === "success") {
        setCartCount(0);
        setCartId(null);
        return data;
      }
    } catch {
      return null;
    }
  }

  useEffect(() => {
    if (userToken) {
      getCartItems();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userToken]);

  return (
    <CartContext.Provider value={{ addToCart, getCartItems, updateCartItem, removeCartItem, clearCart, cartCount, cartId }}>
      {children}
    </CartContext.Provider>
  );
}
