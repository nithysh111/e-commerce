import express from "express";

import {
  getProducts,
  recommendedProducts,
  searchProducts,
  getCategories,
  getBrands,
} from "../controllers/shop.controller.js";

const router = express.Router();
router.get("/products", getProducts);

router.get("/for-you", recommendedProducts);

router.get("/search/:keyword", searchProducts);

router.get("/categories", getCategories);

router.get("/brands", getBrands);

export default router;
