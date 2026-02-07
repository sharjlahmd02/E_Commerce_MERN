import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import Title from "../components/Title";

function Cart() {
  const { products, currency, cartList, updateItemQty, navigate } =
    useContext(ShopContext);

  const [cartData, setCartData] = useState([]);

  // ==========================
  // BUILD CART DATA
  // ==========================
  useEffect(() => {
    const temp = [];

    for (let productId in cartList) {
      for (let size in cartList[productId]) {
        if (cartList[productId][size] > 0) {
          temp.push({
            _id: productId,
            size,
            qty: cartList[productId][size],
          });
        }
      }
    }
    setCartData(temp);
  }, [cartList]);

  // ==========================
  // EMPTY CART
  // ==========================
  if (cartData.length === 0) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center border-t border-gray-200 bg-gradient-to-b from-white to-gray-50">
        <div className="text-center max-w-sm px-4">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center shadow-inner">
            <img src={assets.cart_icon} alt="" className="w-10 opacity-40" />
          </div>

          <h2 className="text-2xl font-semibold text-gray-800">
            Your cart feels lonely
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Add something beautiful and make it happy.
          </p>

          <button
            onClick={() => navigate("/collection")}
            className="mt-6 px-8 py-3 text-sm bg-black text-white rounded-full hover:scale-[1.03] transition"
          >
            EXPLORE COLLECTION
          </button>
        </div>
      </div>
    );
  }

  // ==========================
  // CART PAGE
  // ==========================
  return (
    <div className="border-t  border-gray-200  pt-16 pb-28">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[2.6fr_1fr] gap-14">
        {/* LEFT */}
        <div>
           <Title text_1={"YOUR"} text_2={"CART"} />

          <div className="space-y-6">
            {cartData.map((item, index) => {
              const product = products.find(
                (prod) => prod._id === item._id
              );

              if (!product) return null;

              return (
                <div
                  key={index}
                  className="flex gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition"
                >
                  {/* IMAGE */}
                  <img
                    src={product.image[0]}
                    alt={product.name}
                    className="w-28 h-28 object-cover rounded-xl"
                  />

                  {/* INFO */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-medium text-gray-900 text-lg">
                        {product.name}
                      </p>

                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span>
                          {currency}
                          {product.price}
                        </span>
                        <span className="px-3 py-1 border rounded-full text-xs">
                          Size {item.size}
                        </span>
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex items-center justify-between mt-6">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateItemQty(
                              item._id,
                              item.size,
                              Math.max(1, item.qty - 1)
                            )
                          }
                          className="w-8 h-8 border rounded-full text-sm hover:bg-gray-100"
                        >
                          −
                        </button>

                        <span className="w-8 text-center text-sm">
                          {item.qty}
                        </span>

                        <button
                          onClick={() =>
                            updateItemQty(
                              item._id,
                              item.size,
                              item.qty + 1
                            )
                          }
                          className="w-8 h-8 border rounded-full text-sm hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() =>
                          updateItemQty(item._id, item.size, 0)
                        }
                        className="text-xs uppercase tracking-wide text-gray-400 hover:text-red-500 transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-white border border-gray-100 rounded-2xl p-8 h-fit sticky top-24 shadow-sm">
          <h2 className="text-lg font-semibold mb-6">
            Order Summary
          </h2>

          <CartTotal />

          <button
            onClick={() => navigate("/place-order")}
            className="w-full mt-6 bg-black text-white py-3 text-sm rounded-full hover:scale-[1.02] transition"
          >
            CHECKOUT SECURELY
          </button>

          <button
            onClick={() => navigate("/collection")}
            className="w-full mt-3 py-3 text-sm rounded-full border hover:bg-gray-50 transition"
          >
            Continue Shopping
          </button>

          <p className="text-xs text-gray-400 text-center mt-6">
            Secure payments · Fast delivery · Easy returns
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cart;
