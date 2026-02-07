import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import ProductSkeleton from "../components/ProductSkelton";

function Collection() {
  // =========================
  // CONTEXT
  // =========================
  const { products, search, showSearch } = useContext(ShopContext);

  // =========================
  // STATE
  // =========================
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relevant");
  const [loading, setLoading] = useState(true);

  // =========================
  // FILTER HANDLERS
  // =========================
  const toggleCategory = (e) => {
    const value = e.target.value;
    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const toggleSubCategory = (e) => {
    const value = e.target.value;
    setSubCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // =========================
  // APPLY FILTER
  // =========================
  const applyFilter = () => {
    setLoading(true);

    let productsCopy = [...products];

    if (showSearch && search) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category)
      );
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(item.subCategory)
      );
    }

    setFilterProducts(productsCopy);
    setLoading(false);
  };

  // =========================
  // SORT
  // =========================
  const sortProducts = () => {
    let sorted = [...filterProducts];

    if (sortType === "low-high") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      applyFilter();
      return;
    }

    setFilterProducts(sorted);
  };

  // =========================
  // EFFECTS
  // =========================
  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch, products]);

  useEffect(() => {
    sortProducts();
  }, [sortType]);

  // =========================
  // JSX
  // =========================
  return (
    <div className="pt-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row gap-12">

        {/* ================= FILTER PANEL ================= */}
        <aside className="lg:w-64">
          <div className="sticky top-24">

            {/* FILTER HEADER */}
            <div
              onClick={() => setShowFilter(!showFilter)}
              className="flex items-center justify-between lg:justify-start gap-2 cursor-pointer mb-[10px] lg:mb-5"
            >
              <p className="text-sm tracking-widest font-medium text-gray-800">
                FILTERS
              </p>
              <img
                src={assets.dropdown_icon}
                className={`h-3 lg:hidden transition ${
                  showFilter ? "rotate-90" : ""
                }`}
                alt=""
              />
            </div>

            <div className={`${showFilter ? "block" : "hidden"} lg:block space-y-10`}>

              {/* CATEGORY */}
              <div>
                <p className="text-xs tracking-widest text-gray-400 mb-4">
                  CATEGORY
                </p>
                <div className="flex flex-col gap-3 text-sm text-gray-700">
                  {["Men", "Women", "Kids"].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        value={item}
                        onChange={toggleCategory}
                        className="accent-black"
                      />
                      <span className="group-hover:text-black transition">
                        {item}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* TYPE */}
              <div>
                <p className="text-xs tracking-widest text-gray-400 mb-4">
                  TYPE
                </p>
                <div className="flex flex-col gap-3 text-sm text-gray-700">
                  {["Topwear", "Bottomwear", "Winterwear"].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        value={item}
                        onChange={toggleSubCategory}
                        className="accent-black"
                      />
                      <span className="group-hover:text-black transition">
                        {item}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </aside>

        {/* ================= PRODUCTS ================= */}
        <main className="flex-1">

          {/* HEADER */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <Title text_1={"ALL"} text_2={"COLLECTIONS"} />

            <select
              onChange={(e) => setSortType(e.target.value)}
              className="text-sm border border-gray-300 px-4 py-2 text-gray-600 bg-white focus:outline-none focus:border-black transition"
            >
              <option value="relevant">Sort by: Relevant</option>
              <option value="low-high">Price — Low to High</option>
              <option value="high-low">Price — High to Low</option>
            </select>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-14">
            {loading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))
            ) : filterProducts.length > 0 ? (
              filterProducts.map((product) => (
                <ProductItem
                  key={product._id}
                  id={product._id}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No products found
              </p>
            )}
          </div>

        </main>
      </div>
    </div>
  );
}

export default Collection;
