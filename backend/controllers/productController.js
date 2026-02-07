import Cloudinary from "cloudinary";
import userModel from "../models/userModel.js";
import productModel from "../models/productModel.js";

//Add new product
const addNewProduct = async (req, res) => {
  try {
    const { name, desc, price, category, subCategory, sizes, bestSeller } =
      req.body;

    if (!name || !desc || !price) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const image1 = req.files?.image1?.[0];
    const image2 = req.files?.image2?.[0];
    const image3 = req.files?.image3?.[0];
    const image4 = req.files?.image4?.[0];

    const images = [image1, image2, image3, image4].filter(Boolean);

    const imageURL = await Promise.all(
      images.map(async (img) => {
        const result = await Cloudinary.uploader.upload(img.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );

    const parsedSizes = typeof sizes === "string" ? JSON.parse(sizes) : sizes;

    const newProduct = {
      name,
      desc,
      price: Number(price),
      category,
      subCategory,
      bestSeller: bestSeller === "true" || bestSeller === true,
      sizes: parsedSizes,
      image: imageURL,
      date: Date.now(),
    };

    await productModel.create(newProduct);

    res.status(201).json({
      success: true,
      message: "New product added",
    });
  } catch (error) {
    console.error("ADD PRODUCT ERROR:", error);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

//List all products
const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.status(200).json(products);
  } catch (error) {
    console.error(error.message);
    res.res
      .status(404)
      .json({ success: false, msg: "Failed to fetch product" });
  }
};

//Remove product
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await productModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
    });
  }
};

//Fetch singel product
const fetchSingleProductInfo = async (req, res) => {
  try {
    const { id } = req.params;

    const singleProduct = await productModel.findById(id);

    if (!singleProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json(singleProduct);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch product",
    });
  }
};

// Edit / Update product
const editProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, desc, price, category, subCategory, bestSeller, sizes } =
      req.body;

    const product = await productModel.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // ===== Update text fields =====
    product.name = name;
    product.desc = desc;
    product.price = Number(price);
    product.category = category;
    product.subCategory = subCategory;
    product.bestSeller = bestSeller === "true" || bestSeller === true;
    product.sizes = typeof sizes === "string" ? JSON.parse(sizes) : sizes;

    // ===== Update images (Cloudinary) =====
    const imageFields = ["image1", "image2", "image3", "image4"];
    let updatedImages = [...product.image];

    for (let i = 0; i < imageFields.length; i++) {
      const field = imageFields[i];

      if (req.files && req.files[field]) {
        const file = req.files[field][0];

        const result = await Cloudinary.uploader.upload(file.path, {
          resource_type: "image",
        });

        updatedImages[i] = result.secure_url;
      }
    }

    product.image = updatedImages;

    await product.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("EDIT PRODUCT ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update product",
    });
  }
};

//Add reviews for product
const addReview = async (req, res) => {
  try {
    const { id } = req.params; // product id
    const { rating, comment } = req.body;
    const userId = req.body.userId;

    if (!rating || !comment) {
      return res.status(400).json({
        success: false,
        message: "Rating and comment are required",
      });
    }

    const product = await productModel.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Prevent multiple reviews by same user
    const alreadyReviewed = product.reviews.find(
      (rev) => rev.user.toString() === userId
    );

    if (alreadyReviewed) {
      return res.status(400).json({
        success: false,
        message: "You already reviewed this product",
      });
    }

    //fetching username through ID
    const userData = await userModel.findById(userId);
    const userName = userData.name;

    const review = {
      user: userId,
      username: userName,
      rating: Number(rating),
      comment,
    };

    product.reviews.push(review);

    // Update average rating
    product.rating =
      product.reviews.reduce((acc, item) => acc + item.rating, 0) /
      product.reviews.length;

    await product.save();

    res.status(201).json({
      success: true,
      message: "Review added successfully",
      review,
    });
  } catch (error) {
    console.error("ADD REVIEW ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to add review",
    });
  }
};

export {
  addNewProduct,
  listProducts,
  fetchSingleProductInfo,
  deleteProduct,
  editProduct,
  addReview,
};
