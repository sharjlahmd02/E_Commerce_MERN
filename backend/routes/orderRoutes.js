import express from "express";
import {
  getAllOrders,
  getUserOrders,
  placeOrder,
  placeOrderEasyPaisa,
  placeOrderStripe,
  updateOrderStatus,
  verifyPaymentStripe,
} from "../controllers/orderCotroller.js";
import authUser from "../middlewares/auth.js";

const router = express.Router();

//ADMIN routes
router.get("/list", getAllOrders);
router.post("/status", updateOrderStatus);

//Payment routes
router.post("/place", authUser, placeOrder);
router.post("/stripe", authUser,  placeOrderStripe);
router.post("/easypaisa", placeOrderEasyPaisa);

//verify Payment
router.post("/verify-stripe", authUser, verifyPaymentStripe);

//User routes
router.post("/user-orders", authUser, getUserOrders);

export default router;
