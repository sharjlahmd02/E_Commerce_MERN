import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

function CartTotal() {
  //=========================================
  //===========USE-STATE-VARIABLES===========
  //=========================================

  const { currency, delivery_charges, getTotalAmount } =
    useContext(ShopContext);
  return (
    <div className="w-full">
      <div className="text-2xl ">
        <Title text_1={"CART"} text_2={"TOTALS"} />
      </div>
      <div className="flex flex-col gap-2 mt-2 text-sm">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p>
            {currency}
            {getTotalAmount()}.00
          </p>
        </div>
        <hr className="bg-gray-300" />
        <div className="flex justify-between">
          <p>Shipping Fee</p>
          <p>
            {currency}
            {delivery_charges}.00
          </p>
        </div>
        <hr className="bg-gray-300" />
        <div className="flex justify-between">
          <p className="font-semibold">Total</p>
          <p className="font-semibold">
            {currency}
            {getTotalAmount() === 0 ? 0 : getTotalAmount() + delivery_charges}
            .00
          </p>
        </div>
      </div>
    </div>
  );
}

export default CartTotal;
