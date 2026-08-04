import { createContext, useContext, useState, useEffect } from "react";
import { authAPI, ordersAPI } from "../services/api";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("flipkart_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem("flipkart_wishlist");
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem("flipkart_orders");
      return savedOrders ? JSON.parse(savedOrders) : [
        {
          id: "FK-849201",
          date: new Date().toLocaleDateString(),
          itemTitle: "IndiGo 6E-2041 Flight (DEL ➔ BOM)",
          amount: 4499,
          status: "Confirmed 🟢",
          type: "flight",
          customer: "Verified Customer"
        },
        {
          id: "FK-739102",
          date: new Date().toLocaleDateString(),
          itemTitle: "Apple iPhone 16 Pro Max (Desert Titanium, 256 GB)",
          amount: 144900,
          status: "Out for Delivery 🚚",
          type: "product",
          customer: "Verified Customer"
        }
      ];
    } catch {
      return [];
    }
  });

  const addOrder = async (newOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    try {
      await ordersAPI.createOrder({
        itemTitle: newOrder.itemTitle,
        amount: newOrder.amount,
        type: newOrder.type,
        customer: newOrder.customer,
        username: user?.username || "guest"
      });
    } catch (err) {
      console.warn("Backend order sync notice:", err);
    }
  };

  const cancelOrder = async (orderId, reason = "User requested cancellation") => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          return {
            ...ord,
            status: "Cancelled 🔴 (Refund Initiated)",
            cancellationReason: reason,
            cancelledAt: new Date().toLocaleDateString()
          };
        }
        return ord;
      })
    );
    try {
      await ordersAPI.cancelOrder(orderId, reason);
    } catch (err) {
      console.warn("Backend cancel order sync notice:", err);
    }
    showToast(`Trip / Order ${orderId} cancelled. Refund initiated! 💸`);
  };

  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 3000);
  };

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const saved = localStorage.getItem("flipkart_registered_users");
      return saved ? JSON.parse(saved) : [{ username: "admin", password: "123", name: "Admin User" }];
    } catch {
      return [{ username: "admin", password: "123", name: "Admin User" }];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("flipkart_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [deliveryLocation, setDeliveryLocation] = useState(() => {
    try {
      const savedLoc = localStorage.getItem("flipkart_delivery_location");
      return savedLoc ? JSON.parse(savedLoc) : null;
    } catch {
      return null;
    }
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    try {
      localStorage.setItem("flipkart_delivery_location", JSON.stringify(deliveryLocation));
    } catch (err) {
      console.error("Failed to save delivery location to localStorage", err);
    }
  }, [deliveryLocation]);

  useEffect(() => {
    try {
      localStorage.setItem("flipkart_cart", JSON.stringify(cart));
    } catch (err) {
      console.error("Failed to save cart to localStorage", err);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("flipkart_wishlist", JSON.stringify(wishlist));
    } catch (err) {
      console.error("Failed to save wishlist to localStorage", err);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem("flipkart_registered_users", JSON.stringify(registeredUsers));
    } catch (err) {
      console.error("Failed to save registered users to localStorage", err);
    }
  }, [registeredUsers]);

  const register = async (name, username, password) => {
    const trimmedName = name.trim();
    const trimmedUser = username.trim();
    const trimmedPass = password.trim();

    if (!trimmedUser || !trimmedPass || !trimmedName) {
      return { success: false, message: "Please fill in all fields" };
    }

    try {
      const apiRes = await authAPI.register(trimmedName, trimmedUser, trimmedPass);
      if (apiRes.success && apiRes.user) {
        const sessionUser = {
          name: apiRes.user.name,
          username: apiRes.user.username,
          role: apiRes.user.role,
          token: apiRes.user.token,
          loginTime: new Date().toISOString()
        };
        setUser(sessionUser);
        localStorage.setItem("flipkart_user", JSON.stringify(sessionUser));
        return { success: true };
      }
    } catch (err) {
      console.warn("Backend auth notice, using local handler:", err);
    }

    const existingUser = registeredUsers.find(
      (u) => u.username.toLowerCase() === trimmedUser.toLowerCase()
    );

    if (existingUser) {
      return { success: false, message: "User already exists! Please log in instead." };
    }

    const newUser = {
      name: trimmedName,
      username: trimmedUser,
      password: trimmedPass,
      role: trimmedUser.toLowerCase() === "admin" ? "admin" : "user",
      createdAt: new Date().toISOString()
    };

    setRegisteredUsers([...registeredUsers, newUser]);

    const sessionUser = {
      name: newUser.name,
      username: newUser.username,
      role: newUser.role,
      loginTime: new Date().toISOString()
    };
    setUser(sessionUser);
    localStorage.setItem("flipkart_user", JSON.stringify(sessionUser));

    return { success: true };
  };

  const login = async (username, password) => {
    const trimmedUser = username.trim();
    const trimmedPass = password.trim();

    if (!trimmedUser || !trimmedPass) {
      return { success: false, message: "Please enter both username and password" };
    }

    try {
      const apiRes = await authAPI.login(trimmedUser, trimmedPass);
      if (apiRes.success && apiRes.user) {
        const sessionUser = {
          name: apiRes.user.name,
          username: apiRes.user.username,
          role: apiRes.user.role,
          token: apiRes.user.token,
          loginTime: new Date().toISOString()
        };
        setUser(sessionUser);
        localStorage.setItem("flipkart_user", JSON.stringify(sessionUser));
        return { success: true };
      } else if (apiRes.message && apiRes.message.includes("password")) {
        return { success: false, message: apiRes.message };
      }
    } catch (err) {
      console.warn("Backend auth notice, using local handler:", err);
    }

    const foundUser = registeredUsers.find(
      (u) => u.username.toLowerCase() === trimmedUser.toLowerCase()
    );

    if (!foundUser) {
      const sessionUser = {
        name: trimmedUser,
        username: trimmedUser,
        role: trimmedUser.toLowerCase() === "admin" ? "admin" : "user",
        loginTime: new Date().toISOString()
      };
      setUser(sessionUser);
      localStorage.setItem("flipkart_user", JSON.stringify(sessionUser));
      return { success: true };
    }

    if (foundUser.password !== trimmedPass) {
      return { success: false, message: "Incorrect password. Please try again." };
    }

    const sessionUser = {
      name: foundUser.name || foundUser.username,
      username: foundUser.username,
      role: foundUser.role,
      loginTime: new Date().toISOString()
    };

    setUser(sessionUser);
    localStorage.setItem("flipkart_user", JSON.stringify(sessionUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem("flipkart_user");
    } catch (err) {
      console.error("Failed to remove user session", err);
    }
  };

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: (updated[existingIndex].quantity || 1) + 1,
        };
        return updated;
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    showToast(`Added "${product.title || product.name}" to Cart 🛒`);
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showToast(`Removed from Wishlist 💔`);
        return prev.filter((item) => item.id !== product.id);
      } else {
        showToast(`Saved to Wishlist ❤️`);
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const getWishlistCount = () => {
    return wishlist.length;
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === productId) {
            const newQty = (item.quantity || 1) + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * (item.quantity || 1), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + (item.quantity || 1), 0);
  };

  useEffect(() => {
    try {
      localStorage.setItem("flipkart_orders", JSON.stringify(orders));
    } catch (err) {
      console.error("Failed to save orders to localStorage", err);
    }
  }, [orders]);

  return (
    <CartContext.Provider
      value={{
        cart,
        user,
        login,
        register,
        logout,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        wishlist,
        toggleWishlist,
        isInWishlist,
        getWishlistCount,
        orders,
        addOrder,
        cancelOrder,
        toastMessage,
        showToast,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        deliveryLocation,
        setDeliveryLocation,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
