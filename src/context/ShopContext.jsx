import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = `$`;
  const delivery_fee = 10;
  const navigate = useNavigate();

  // -------------------
  // States
  // -------------------
  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});

  // NEW 🔹 Auth & Role States
  const [user, setUser] = useState(null); // { id, name, role }
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // -------------------
  // CART FUNCTIONS
  // -------------------
  const addToCart = (itemId, size) => {
    if (!size) {
      toast.error("Select Product Size");
      return;
    }

    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    setCartItems(cartData);
    toast.success("Added to Cart");
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalCount += cartItems[items][item];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalCount;
  };

  const updateQuantity = (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity;
    setCartItems(cartData);
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalAmount += itemInfo.price * cartItems[items][item];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalAmount;
  };

  // -------------------
  // WISHLIST FUNCTIONS
  // -------------------
  const toggleWishlist = (itemId) => {
    setWishlist((prev) => {
      if (prev.includes(itemId)) {
        toast.info("Removed from Wishlist");
        return prev.filter((id) => id !== itemId);
      } else {
        toast.success("Added to Wishlist");
        return [...prev, itemId];
      }
    });
  };

  const isInWishlist = (itemId) => {
    return wishlist.includes(itemId);
  };

  // -------------------
  // AUTH FUNCTIONS
  // -------------------
  const login = (userData) => {
    // userData = { id, name, role: "user" | "admin" }
    setUser(userData);
    setIsAuthenticated(true);
    toast.success(`Welcome back, ${userData.name}`);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    toast.info("Logged out");
    navigate("/");
  };

  const isAdmin = user?.role === "admin";

  // -------------------
  // CONTEXT VALUE
  // -------------------
  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    wishlist,
    toggleWishlist,
    isInWishlist,

    // NEW 🔹 Auth
    user,
    setUser,
    isAuthenticated,
    login,
    logout,
    isAdmin,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
