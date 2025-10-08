import express from "express";
import { createOrder, getAllOrders, getUserOrders } from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/", getAllOrders);
router.get("/user/:clientId", getUserOrders);

export default router;