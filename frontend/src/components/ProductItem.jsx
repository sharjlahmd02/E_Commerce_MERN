import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

function ProductItem({ id, image, name, price }) {
  const { currency } = useContext(ShopContext);

  return (
    <Link
      to={`/products/${id}`}
      className="group block"
    >
      <div className="relative bg-[#f7f7f7] rounded-2xl overflow-hidden">

        {/* Product Image */}
        <img
          src={image[0]}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
      </div>

      {/* Product Info */}
      <div className="mt-4 text-center sm:text-left">
        <h3 className="text-sm md:text-base font-normal text-[#1f1f1f] leading-snug line-clamp-2">
          {name}
        </h3>

        <p className="mt-1 text-sm font-semibold tracking-wide text-gray-800">
          {currency}
          {price}
        </p>
      </div>
    </Link>
  );
}

export default ProductItem;
