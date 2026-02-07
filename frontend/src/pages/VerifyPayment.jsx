import React, { useContext, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function a() {
  const { navigate, token, setCartList, backend_url } = useContext(ShopContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const verifyPayment = async () => {
    try {
      if (!token) return null;

      const respone = await axios.post(
        `${backend_url}/api/order/verify-stripe`,
        { success, orderId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (respone.data.success) {
        setCartList({})
        navigate('/orders')
      } else {
        navigate('/cart')
      }
    } catch (error) {
        console.log(error)
        toast.error(error.message)
    }
  };

  useEffect(() => {
    verifyPayment();
  }, [token]);

  return <div>Verified</div>;
}

export default a;
