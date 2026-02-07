import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import ProductItem from "./ProductItem";
import ProductSkeleton from "./ProductSkelton";

function RelatedProducts({ category, subCategory }) {
  // =========================
  // STATE
  // =========================
  const { products } = useContext(ShopContext);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // EFFECT
  // =========================
  useEffect(() => {
    setLoading(true);

    if (products.length > 0) {
      const productsCopy = products
        .filter((item) => item.category === category)
        .filter((item) => item.subCategory === subCategory);

      setRelatedProducts(productsCopy.slice(0, 5));
    }

    setLoading(false);
  }, [products, category, subCategory]);

  // =========================
  // JSX
  // =========================
  return (
    <div className="my-24">
      <div className="text-center text-3xl py-2">
        <Title text_1={"RELATED"} text_2={"PRODUCTS"} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {loading
          ? Array.from({ length: 5 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))
          : relatedProducts.map((product) => (
              <ProductItem
                key={product._id}
                id={product._id}
                image={product.image}
                name={product.name}
                price={product.price}
              />
            ))}
      </div>
    </div>
  );
}

export default RelatedProducts;
