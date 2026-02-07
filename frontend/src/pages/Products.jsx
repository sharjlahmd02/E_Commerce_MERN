import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts";
import axios from "axios";
import { toast } from "react-toastify";

function Products() {
  const { productId } = useParams();
  const { products, currency, addToCart, token, backend_url } = useContext(ShopContext);
  const [productDetails, setProductDetails] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [size, setSize] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [activeTab, setActiveTab] = useState("description");

  const navigate = useNavigate();

  // =========================
  // FETCH PRODUCT DETAILS
  // =========================
  const fetchProductDetails = () => {
    setIsLoading(true);

    setTimeout(() => {
      const product = products.find((p) => String(p._id) === String(productId));
      if (product) {
        setProductDetails(product);
        setMainImage(product.image[0]);
      }
      setIsLoading(false);
    }, 300); // shimmer delay
  };

  // =========================
  // ADD REVIEW
  // =========================
  const addReview = async () => {
    if (!token) return navigate("/login/1");

    if (!rating || comment.trim() === "") {
      toast.error("Please select rating and write a review");
      return;
    }

    try {
      const { data } = await axios.post(
        `${backend_url}/api/product/review/${productId}`,
        { rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setProductDetails((prev) => ({
        ...prev,
        reviews: [...prev.reviews, data.review],
      }));

      setRating(0);
      setComment("");
      toast.success("Review added successfully", { autoClose: 1000 });
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add review", { autoClose: 1000 });
    }
  };

  // =========================
  // USE EFFECT
  // =========================
  useEffect(() => {
    fetchProductDetails();
  }, [productId, products]);

  // =========================
  // SHIMMER SKELETON
  // =========================
  const ProductSkeleton = () => (
    <div className="animate-pulse border-t border-gray-200 pt-10 space-y-8">
      <div className="flex flex-col sm:flex-row gap-12">
        <div className="flex-1 flex flex-col-reverse sm:flex-row gap-4">
          <div className="flex sm:flex-col w-full sm:w-[20%] gap-2 overflow-x-auto sm:overflow-y-auto">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-200 rounded aspect-square w-[24%] sm:w-full" />
            ))}
          </div>
          <div className="w-full sm:w-[80%] bg-gray-200 rounded-lg aspect-square" />
        </div>

        <div className="flex-1 space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-5 h-5 bg-gray-200 rounded" />
            ))}
            <div className="w-12 h-4 bg-gray-200 rounded ml-2" />
          </div>
          <div className="h-10 w-1/4 bg-gray-200 rounded" />
          <div className="space-y-2 mt-4">
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-4 bg-gray-200 rounded w-4/6" />
          </div>
          <div className="flex gap-2 my-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-200 w-12 h-10 rounded" />
            ))}
          </div>
          <div className="bg-gray-200 w-32 h-12 rounded" />
        </div>
      </div>

      <div className="mt-10 space-y-4">
        <div className="flex gap-2">
          <div className="h-6 w-32 bg-gray-200 rounded" />
          <div className="h-6 w-36 bg-gray-200 rounded" />
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full bg-gray-200 rounded" />
          <div className="h-4 w-5/6 bg-gray-200 rounded" />
          <div className="h-4 w-4/6 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );

  if (isLoading || !productDetails) return <ProductSkeleton />;

  // =========================
  // RENDER PRODUCT DETAILS
  // =========================
  return (
    <div className="border-t border-gray-200 pt-10 space-y-10">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="hidden md:block mb-5 text-gray-500 hover:text-black"
      >
        ← Back
      </button>

      <div className="flex flex-col sm:flex-row gap-12">
        {/* Images */}
        <div className="flex-1 flex flex-col-reverse sm:flex-row gap-4">
          <div className="flex sm:flex-col w-full sm:w-[20%] gap-2 overflow-x-auto sm:overflow-y-auto">
            {productDetails.image.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setMainImage(img)}
                className="cursor-pointer w-[24%] sm:w-full sm:mb-3"
                alt=""
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img src={mainImage} className="w-full h-auto" alt="" />
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 space-y-4">
          <h1 className="text-2xl font-medium">{productDetails.name}</h1>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <img
                key={star}
                src={star <= Math.round(productDetails.rating) ? assets.star_icon : assets.star_dull_icon}
                className="w-3.5"
                alt=""
              />
            ))}
            <p className="text-gray-600">({productDetails.reviews?.length || 0})</p>
          </div>
          <p className="text-3xl font-medium mt-2">{currency}{productDetails.price}</p>
          <p className="text-gray-500 md:w-4/5">{productDetails.description}</p>

          {/* Size Selector */}
          <div className="flex flex-col gap-2 mt-4">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productDetails.sizes.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setSize(s)}
                  className={`py-2 px-4 rounded border cursor-pointer ${
                    s === size ? "bg-black text-white border-none" : "bg-gray-100 border-gray-200"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() =>
              token ? addToCart(productDetails._id, size) : navigate("/login/1")
            }
            className="bg-black text-white py-3 px-8 mt-4 hover:bg-gray-800 transition"
          >
            ADD TO CART
          </button>

          <hr className="mt-6 border-gray-300" />

          <div className="text-sm text-gray-500 mt-4 space-y-1">
            <p>100% Original products.</p>
            <p>Cash on delivery available.</p>
            <p>Easy return & exchange within 7 days.</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10">
        <div className="flex border-b border-gray-300">
          <p
            className={`px-5 py-3 cursor-pointer ${
              activeTab === "description" ? "bg-gray-100 font-semibold" : ""
            }`}
            onClick={() => setActiveTab("description")}
          >
            Description
          </p>
          <p
            className={`px-5 py-3 cursor-pointer ${
              activeTab === "reviews" ? "bg-gray-100 font-semibold" : ""
            }`}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews ({productDetails.reviews?.length || 0})
          </p>
        </div>

        {/* Description */}
        {activeTab === "description" && (
          <div className="px-6 py-6 text-gray-500 text-sm">{productDetails.desc}</div>
        )}

        {/* Reviews */}
        {activeTab === "reviews" && (
          <div className="px-6 py-6 space-y-6">
            {/* Write Review */}
            <div className="space-y-3">
              <p className="font-medium">Write a Review</p>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <img
                    key={star}
                    src={star <= rating ? assets.star_icon : assets.star_dull_icon}
                    className="w-4 cursor-pointer"
                    onClick={() => setRating(star)}
                    alt=""
                  />
                ))}
              </div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your review..."
                rows={4}
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-black"
              />
              <button
                onClick={addReview}
                className="bg-black text-white px-6 py-2 hover:bg-gray-800 transition"
              >
                Submit Review
              </button>
            </div>

            {/* Existing Reviews */}
            {productDetails.reviews && productDetails.reviews.length > 0 ? (
              productDetails.reviews.map((rev, i) => (
                <div key={i} className="border-b border-gray-300 pb-4">
                  <div className="flex justify-between items-center">
                    <p className="font-medium text-gray-800">{rev.username || "Anonymous"}</p>
                    <p className="text-xs text-gray-400">
                      {rev.createdAt ? new Date(rev.createdAt).toLocaleDateString() : "Just now"}
                    </p>
                  </div>
                  <div className="flex gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <img
                        key={s}
                        src={s <= rev.rating ? assets.star_icon : assets.star_dull_icon}
                        className="w-3.5"
                        alt=""
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mt-2">{rev.comment}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No reviews yet.</p>
            )}
          </div>
        )}
      </div>

      {/* Related Products */}
      <RelatedProducts category={productDetails.category} subCategory={productDetails.subCategory} />
    </div>
  );
}

export default Products;
