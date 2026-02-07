import express from 'express';
import { addToCart, updateCart, getUserCart } from '../controllers/cartController.js';
import authUser from '../middlewares/auth.js';

const router = express.Router();

// Route to add item to cart
router.post('/add', authUser, addToCart);

// Route to update cart item
router.post('/update', authUser, updateCart);

// Route to get user cart details
router.post('/user', authUser, getUserCart);




export default router;
