import express from "express";
import { createBooking, getMyBookings, cancelBooking } from "../controllers/booking.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * @swagger
 * /bookings:
 *   post:
 *     summary: Book a car
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [carId, startDate, endDate]
 *             properties:
 *               carId: { type: integer, example: 1 }
 *               startDate: { type: string, example: "2025-11-10" }
 *               endDate: { type: string, example: "2025-11-12" }
 *     responses:
 *       201:
 *         description: Booking confirmed
 */
router.post("/", verifyToken, createBooking);

/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Get logged-in user's bookings
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of bookings
 */
router.get("/", verifyToken, getMyBookings);

/**
 * @swagger
 * /bookings/{id}/cancel:
 *   put:
 *     summary: Cancel a booking
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Booking cancelled
 */
router.put("/:id/cancel", verifyToken, cancelBooking);

export default router;
