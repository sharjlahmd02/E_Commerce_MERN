import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Orders() {
  const { backend_url, token, currency } = useContext(ShopContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadOrders = async () => {
    try {
      if (!token) return;
      setLoading(true);

      const response = await axios.post(
        `${backend_url}/api/order/user-orders`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        setOrders([...response.data.orders].sort((a, b) => b.date - a.date));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [token]);

  useEffect(() => {
    if (!token) {
      setOrders([]);
    }
  }, [token]);

  return (
    <div>
      {orders.length === 0 ? (
        <div className="min-h-[70vh] flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            {/* Orders Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="72"
              height="72"
              fill="currentColor"
              className="mx-auto mb-6 text-gray-400"
              viewBox="0 0 16 16"
            >
              <path d="M8.515 1.019A7 7 0 1 0 15 8a.5.5 0 0 1 1 0A8 8 0 1 1 8.019.515a.5.5 0 0 1 .496.504z" />
              <path d="M7.5 5.5a.5.5 0 0 1 .5.5v3l2 1a.5.5 0 0 1-.5.866l-2.25-1.125A.5.5 0 0 1 7 9.75V6a.5.5 0 0 1 .5-.5z" />
            </svg>

            <h2 className="text-xl font-semibold text-gray-800">
              No orders yet
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              You haven’t placed any orders yet. Once you do, they’ll appear
              here.
            </p>

            <button
              onClick={() => navigate("/collection")}
              className="mt-6 bg-black text-white text-sm px-8 py-3 cursor-pointer hover:bg-gray-900 transition"
            >
              START SHOPPING
            </button>
          </div>
        </div>
      ) : (
        <div className="border-t border-gray-200 pt-16">
          <div className="flex items-center justify-between mb-6">
            <div className="text-2xl">
              <Title text_1={"MY"} text_2={"ORDERS"} />
            </div>

            <button
              onClick={loadOrders}
              disabled={loading}
              className="border px-5 py-2 text-sm font-medium rounded-sm cursor-pointer text-gray-600 hover:bg-gray-100 disabled:opacity-50"
            >
              {loading ? "Tracking..." : "Track Orders"}
            </button>
          </div>

          <div>
            {orders.slice(0, 4).map((order, index) =>
              order.items.map((product, pIndex) => (
                <div
                  key={`${index}-${pIndex}`}
                  className="py-4 border-t border-b border-gray-300 text-gray-400 flex flex-col md:flex-row md:items-center gap-4"
                >
                  <div className="flex items-start gap-6 text-sm flex-1">
                    <img src={product.image[0]} className="w-16 sm:w-20" />

                    <div>
                      <p className="sm:text-base font-medium mt-2 text-gray-700">
                        {product.name}
                      </p>

                      <div className="flex items-center gap-3 mt-2 text-base text-gray-700">
                        <p className="text-lg">
                          {currency}
                          {product.price}
                        </p>
                        <p>Quantity: {product.quantity}</p>
                        <p>Size: {product.size}</p>
                      </div>

                      <p className="mt-1 text-gray-700">
                        Date:{" "}
                        <span className="text-gray-400">
                          {new Date(order.date).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </p>

                      <p className="mt-1 text-gray-700">
                        Payment:{" "}
                        <span className="text-gray-400">
                          {order.paymentMethod.toUpperCase()}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex md:w-1/2 justify-between">
                    <div className="flex items-center gap-2 ml-auto">
                      <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                      <p className="text-sm md:text-base">{order.status}</p>
                    </div>

                    {/* <button
                  onClick={loadOrders}
                  disabled={loading}
                  className="border px-4 p-2 text-sm font-medium rounded-sm text-gray-500 disabled:opacity-50"
                >
                  {loading ? "Refreshing..." : "Track Order"}
                </button> */}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
