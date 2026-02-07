import userModel from "../models/userModel.js";

//Add to cart
const addToCart = async (req, res) => {
  try {
    const userId = req.body.userId; // from auth middleware
    const { itemId, size } = req.body;

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    let cartData = user.cartData || {};
    if (!cartData[itemId]) cartData[itemId] = {};
    cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;

    user.cartData = cartData;
    user.markModified("cartData"); // <-- mark as modified
    await user.save();

    res.status(200).json({
      success: true,
      userId: userId,
      message: "Item added to cart successfully",
      cartData: user.cartData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error adding item to cart",
      error: error.message,
    });
  }
};

//Update cart item
const updateCart = async (req, res) => {
  try {
    const { itemId, size, quantity } = req.body;
    const userId = req.body.userId;

    if (!itemId || !size || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: "ItemId, size and quantity are required",
      });
    }

    const qty = Number(quantity);
    if (isNaN(qty)) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a number",
      });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    let cartData = user.cartData || {};

    if (!cartData[itemId] || !cartData[itemId][size]) {
      return res.status(400).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    // remove item
    if (qty <= 0) {
      delete cartData[itemId][size];

      if (Object.keys(cartData[itemId]).length === 0) {
        delete cartData[itemId];
      }
    } else {
      cartData[itemId][size] = qty;
    }

    user.cartData = cartData;
    user.markModified("cartData"); // ✅ REQUIRED
    await user.save();

    res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      cartData,
    });
  } catch (error) {
    console.log("UPDATE CART ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Error updating cart",
    });
  }
};


//Get user cart details
const getUserCart = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User ID missing",
      });
    }

    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      cartData: user.cartData || {},
    });
  } catch (error) {
    console.log("GET CART ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching cart data",
    });
  }
};


export { addToCart, updateCart, getUserCart };
