import express from "express";
import { getCars, addCar } from "../controllers/car.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";

const router = express.Router();

/**
 * @swagger
 * /cars:
 *   get:
 *     summary: Get all available cars with filters
 *     tags: [Cars]
 *     parameters:
 *       - in: query
 *         name: type
 *         schema: { type: string }
 *       - in: query
 *         name: make
 *         schema: { type: string }
 *       - in: query
 *         name: minPrice
 *         schema: { type: number }
 *     responses:
 *       200:
 *         description: List of cars
 */
router.get("/", getCars);

/**
 * @swagger
 * /cars:
 *   post:
 *     summary: Add new car (Admin only)
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               plateNumber: { type: string, example: "MH12AB9999" }
 *               make: { type: string, example: "Honda" }
 *               model: { type: string, example: "City" }
 *               type: { type: string, example: "Sedan" }
 *               pricePerDay: { type: number, example: 2000 }
 *               city: { type: string, example: "Pune" }
 *     responses:
 *       201:
 *         description: Car added successfully
 */
router.post("/", verifyToken, requireRole("admin"), addCar);

export default router;
