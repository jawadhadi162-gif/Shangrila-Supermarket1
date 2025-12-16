import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  createOrder,
  getOrders,
  getOrderById,
} from "../controllers/order.controller.js";

const router = express.Router();

router.post("/", protectRoute, createOrder);
router.get("/", protectRoute, getOrders);
router.get("/:id", protectRoute, getOrderById);

export default router;
