import express from "express";
import {
  addNewProduct,
  listProducts,
  deleteProduct,
  fetchSingleProductInfo,
  editProduct,
  addReview
} from "../controllers/productController.js";
import upload from "../middlewares/multer.js";
// import adminAuth from '../middlewares/adminAuthMiddleware.js'
import userAuth from '../middlewares/auth.js'

//initialized the express router
const router = express.Router();

router.post(
  "/add-prod",
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  addNewProduct
);
router.get("/all-prod", listProducts);
router.get("/single-prod/:id", fetchSingleProductInfo);
router.delete("/delete-prod/:id", deleteProduct);
router.put(
  "/edit-prod/:id",
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  editProduct
);

router.post("/review/:id", userAuth, addReview);


export default router;
