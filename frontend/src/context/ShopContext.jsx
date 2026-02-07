import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  //=========================================
  //===========USE-STATE-VARIABLES===========
  //=========================================

  const currency = "$ ";
  const delivery_charges = 10;
  const backend_url = import.meta.env.VITE_BACKEND_URL;
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartList, setCartList] = useState({});
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [cartCount, setCartCount] = useState(0);

  //=========================================
  //===========FUNCTIONS=====================
  //=========================================

  const addToCart = async (itemId, size) => {
    //For size check while doing add to cart
    if (!size) {
      toast.error("Select any size of the product", { autoClose: 2000 });
      return;
    }

    let cartData = structuredClone(cartList);

    if (cartData[itemId]) {
      //LOGIC (Agar ek item pehly hi cart may with M size tu dubara add krny k bajai uska count bhra do)
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      //Totally new entry on product in Cartlist
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    setCartList(cartData);

    console.log(token);

    if (token) {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/cart/add`,
          { itemId, size },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.data.success) {
          return toast.error(res.data.message || "Failed to add item to cart");
        }

        // optional: sync cart from backend
        // setCartList(res.data.cartData);
      } catch (error) {
        console.log("ADD TO CART ERROR:", error);

        toast.error(
          error.response?.data?.message ||
            "Something went wrong while adding to cart"
        );
      }
    }
  };

  //To get cart count
  const getCartCount = () => {
    let totalCount = 0;

    for (let itemId in cartList) {
      for (let sizes in cartList[itemId]) {
        const quantity = cartList[itemId][sizes];
        if (quantity > 0) {
          totalCount += quantity;
        }
      }
    }

    return totalCount;
  };

  //To increase qty or delete item for cart
  const updateItemQty = async (itemId, size, qty) => {
    let cartData = structuredClone(cartList);

    cartData[itemId][size] = qty;

    setCartList(cartData);

    if (token) {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/cart/update`,
          { itemId, size, quantity: qty },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } catch (error) {}
    }
  };

  //get user cart details
  const getUserCart = async () => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart/user`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        setCartList(res.data.cartData);
        console.log(cartList);
      }
    } catch (error) {
      if (error.response?.status !== 401) {
        toast.error(
          error.response?.data?.message ||
            "Something went wrong while fetching cart data"
        );
      }
    }
  };

  //To get total amount of cart
  const getTotalAmount = () => {
    let totalAmount = 0;

    //cartList[productId][sizes] defines the qty of products
    for (const productId in cartList) {
      let itemInfo = products.find((prod) => prod._id === productId);
      for (const sizes in cartList[productId]) {
        try {
          let quantity = cartList[productId][sizes];
          if (quantity > 0) {
            totalAmount += quantity * itemInfo.price;
          }
        } catch (error) {}
      }
    }
    return totalAmount;
  };

  // Get Products from backend
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/product/all-prod`
      );

      setProducts(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  //======================================
  //==========USE-EFFECTS=================
  //======================================
  
  // fetch products once
  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!token && localStorage.getItem("token")) {
      setToken(localStorage.getItem("token"));
    }
  }, []);

  useEffect(() => {
    if (token) {
      getUserCart();
    }
  }, [token]);

  //For clearing cart on logout
  useEffect(() => {
  if (!token) {
    setCartList({});
  }
}, [token]);


  //=========================================

  //These values I can access anywhere using that Context
  const value = {
    products,
    currency,
    delivery_charges,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    addToCart,
    cartList,
    setCartList,
    getCartCount,
    updateItemQty,
    getTotalAmount,
    navigate,
    backend_url,
    setToken,
    token,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
