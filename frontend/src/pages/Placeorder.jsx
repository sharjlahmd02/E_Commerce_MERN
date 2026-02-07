import React, { useContext, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Placeorder() {
  const [payMethod, setPayMethod] = useState("cod");
  const navigate = useNavigate();
  const {
    backend_url,
    token,
    cartList,
    setCartList,
    getTotalAmount,
    delivery_charges,
    products,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  //onChange handler for form fields
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData((data) => ({
      ...data,
      [name]: value,
    }));
  };

  //onSubmit handler for form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let orderItems = [];

      for (const productId in cartList) {
        for (const size in cartList[productId]) {
          const quantity = cartList[productId][size];

          if (quantity > 0) {
            const itemInfo = structuredClone(
              products.find((prod) => prod._id === productId)
            );

            if (itemInfo) {
              itemInfo.size = size;
              itemInfo.quantity = quantity;
              orderItems.push(itemInfo);
            }
          }
        }
      }

      const orderData = {
        items: orderItems,
        amount: getTotalAmount() + delivery_charges,
        address: formData,
      };

      switch (payMethod) {
        //COD
        case "cod":
          const codRes = await axios.post(
            `${backend_url}/api/order/place`,
            orderData,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (codRes.data.success) {
            setCartList({});
            navigate("/orders");
            toast.success("Order placed successfully");
          } else {
            toast.error(codRes.data.message || "Failed to place order");
          }
          break;

        //Stripe
        case "stripe":
          const stripeOrderData = {
            items: orderItems,
            amount: getTotalAmount(),
            address: formData,
          };

          const stripeRes = await axios.post(
            `${backend_url}/api/order/stripe`,
            stripeOrderData,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (stripeRes.data.success) {
            const { session_url } = stripeRes.data;
            window.location.replace(session_url);
          } else {
            toast.error(stripeRes.data.message);
          }

          break;

        //Razorpay

        default:
          break;
      }
    } catch (error) {
      console.error("PLACE ORDER ERROR:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t border-gray-200"
    >
      {/* ---------------LEFT SECTION------------------------- */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text_1={"DELIVERY"} text_2={"INFORMATION"} />
        </div>

        {/* Two field in on row */}
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="First name"
            onChange={handleChange}
            name="firstName"
            value={formData.firstName}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            required
          />
          <input
            type="text"
            placeholder="Last name"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            onChange={handleChange}
            name="lastName"
            value={formData.lastName}
            required
          />
        </div>

        {/* Single field in on row */}
        <input
          type="email"
          placeholder="Email address"
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          onChange={handleChange}
          name="email"
          value={formData.email}
          required
        />

        {/* Single field in on row */}
        <input
          type="text"
          placeholder="Street"
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          onChange={handleChange}
          name="street"
          value={formData.street}
          required
        />

        {/* Two field in on row */}
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="City"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            onChange={handleChange}
            name="city"
            value={formData.city}
            required
          />
          <input
            type="text"
            placeholder="State"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            onChange={handleChange}
            name="state"
            value={formData.state}
            required
          />
        </div>

        {/* Two field in on row */}
        <div className="flex gap-3">
          <input
            type="number"
            placeholder="Zipcode"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            onChange={handleChange}
            name="zipcode"
            value={formData.zipcode}
            required
          />
          <input
            type="text"
            placeholder="Country"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            onChange={handleChange}
            name="country"
            value={formData.country}
            required
          />
        </div>

        {/* Single field in on row */}
        <input
          type="number"
          placeholder="Phone"
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          onChange={handleChange}
          name="phone"
          value={formData.phone}
          required
        />
      </div>

      {/* ---------------RIGHT SECTION------------------------- */}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>

        <div className="mt-12">
          <Title text_1={"PAYMENT"} text_2={"METHOD"} />

          {/* -----------------PAY METHOD-------------- */}
          <div className="flex flex-col gap-3 lg:flex-row">
            <div
              onClick={() => setPayMethod("stripe")}
              className={`flex items-center gap-3 border border-gray-400 rounded-md p-2 px-3 cursor-pointer`}
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  payMethod === "stripe" ? "bg-green-400 border-none" : ""
                }`}
              ></p>
              <img src={assets.stripe_logo} className="h-5 mx-4" alt="" />
            </div>
            <div
              onClick={() => setPayMethod("razorpay")}
              className="flex items-center gap-3 border border-gray-400 rounded-md p-2 px-3 cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  payMethod === "razorpay" ? "bg-green-400 border-none" : ""
                }`}
              ></p>
              <img src={assets.easypaisa_icon} className="h-5 mx-4" alt="" />
            </div>
            <div
              onClick={() => setPayMethod("cod")}
              className="flex items-center gap-3 border border-gray-400 rounded-md p-2 px-3 cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  payMethod === "cod" ? "bg-green-400 border-none" : ""
                }`}
              ></p>
              <p className="text-gray-500 text-sm mx-4 font-medium">
                Cash on delivery
              </p>
            </div>
          </div>

          <div className="w-full text-end">
            <button
              type="submit"
              className="bg-black text-white text-sm my-8 px-8 py-3 active:bg-gray-800 cursor-pointer"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default Placeorder;
