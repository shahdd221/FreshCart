import { createContext, useState, useContext } from "react";
import axios from "axios";
import { UserContext } from "./UserContext";
import toast from "react-hot-toast";

export let WishListContext = createContext();

const BASE_URL = "https://ecommerce.routemisr.com";

export default function WishListContextProvider({ children }) {
  const { userToken } = useContext(UserContext);
  const [wishList, setWishList] = useState([]);

  const headers = { token: userToken };

  async function addToWishList(productId) {
    try {
      const { data } = await axios.post(
        `${BASE_URL}/api/v1/wishlist`,
        { productId },
        { headers }
      );
      if (data.status === "success") {
        setWishList(data.data);
        toast.success("Added to wishlist ❤️");
        return data;
      }
    } catch {
      toast.error("Failed to add to wishlist");
      return null;
    }
  }

  async function removeFromWishList(productId) {
    try {
      const { data } = await axios.delete(
        `${BASE_URL}/api/v1/wishlist/${productId}`,
        { headers }
      );
      if (data.status === "success") {
        setWishList(data.data);
        toast.success("Removed from wishlist");
        return data;
      }
    } catch {
      toast.error("Failed to remove from wishlist");
      return null;
    }
  }

  async function getWishList() {
    try {
      const { data } = await axios.get(`${BASE_URL}/api/v1/wishlist`, { headers });
      if (data.status === "success") {
        setWishList(data.data.map(item => item._id));
        return data;
      }
    } catch {
      return null;
    }
  }

  return (
    <WishListContext.Provider value={{ addToWishList, removeFromWishList, getWishList, wishList, setWishList }}>
      {children}
    </WishListContext.Provider>
  );
}
