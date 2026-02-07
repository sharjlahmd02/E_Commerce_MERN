import OrderModel from "../models/orderModel.js";
import UserModel from "../models/userModel.js";
import Stripe from "stripe";

const currency = "USD";
const deleveryCharge = 10;

//gateway initialization
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

//Placing an order by COD
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address, paymentMethod } = req.body;

    if (!userId || !items || !items.length || !address || !amount) {
      return res.status(400).json({
        success: false,
        message: "Missing required order fields",
      });
    }

    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod: paymentMethod || "cod",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new OrderModel(orderData);
    await newOrder.save();

    await UserModel.findByIdAndUpdate(userId, { cartData: {} });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      orderDetails: newOrder,
    });
  } catch (error) {
    console.log("PLACE ORDER ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//Placing an order by Stripe
const placeOrderStripe = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const { origin } = req.headers;

    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod: "Stripe",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new OrderModel(orderData);
    await newOrder.save();

    const lineItems = items.map((item) => ({
      price_data: {
        currency: currency,
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    lineItems.push({
      price_data: {
        currency: currency,
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: deleveryCharge * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
      line_items: lineItems,
      mode: "payment",
    });

    res.status(200).json({
      success: true,
      session_url: session.url,
    });
  } catch (error) {
    console.log("PLACE ORDER STRIPE ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//Verify Payment for Stripe
const verifyPaymentStripe = async (req, res) => {
  try {
    const { orderId, success } = req.body;
    const userId = req.body.userId;

    const isSuccess = success === "true";

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "Order ID missing",
      });
    }

    if (isSuccess) {
      await OrderModel.findByIdAndUpdate(orderId, { payment: true });
      await UserModel.findByIdAndUpdate(userId, { cartData: {} });

      return res.status(200).json({
        success: true,
        message: "Payment verified successfully",
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Payment failed",
      });
    }
  } catch (error) {
    console.log("VERIFY STRIPE ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Placing an order by EasyPaisa (minimal)
const placeOrderEasyPaisa = async (req, res) => {
  try {
    const { userId, items, amount, address, phoneNumber } = req.body;

    // Check phone number
    if (!phoneNumber.startsWith("03") || phoneNumber.length !== 11) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number",
      });
    }

    // Create order with successful payment
    const order = await OrderModel.create({
      userId,
      items,
      amount,
      address,
      paymentMethod: "Easy Paisa",
      payment: true,
      date: Date.now(),
    });

    // Empty cart
    await UserModel.findByIdAndUpdate(userId, { cartData: {} });
    
    res.json({
      success: true,
      message: "Payment successful",
      orderId: order._id,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Payment error",
    });
  }
};
// Get all orders for ADMIN
const getAllOrders = async (req, res) => {
  try {
    const orders = await OrderModel.find().sort({ date: -1 });

    res.status(200).json({
      success: true,
      message: "All orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.log("GET ALL ORDERS ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//Get orders of a particular user
const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.body;

    const orders = await OrderModel.find({ userId });

    res.status(200).json({
      success: true,
      message: "User orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.log("GET USER ORDERS ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update order status by ADMIN
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    // allowed statuses (safety)
    const allowedStatus = [
      "Order Placed",
      "Ready To Dispatch",
      "On The Way",
      "Delivered",
    ];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await OrderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.log("UPDATE ORDER STATUS ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export {
  placeOrder,
  placeOrderStripe,
  placeOrderEasyPaisa,
  getAllOrders,
  getUserOrders,
  updateOrderStatus,
  verifyPaymentStripe,
};
