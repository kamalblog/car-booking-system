import { Booking, Car } from "../models/index.js";
import sequelize from "../config/db.js";
import { Op } from "sequelize";

export const createBooking = async (req, res) => {
  const { carId, startDate, endDate } = req.body;
  const userId = req.user.id;

  const transaction = await sequelize.transaction();
  try {
    // lock the car row
    const car = await Car.findOne({ where: { id: carId }, transaction, lock: true });
    if (!car) throw new Error("Car not found");

    // check overlapping booking
    const conflict = await Booking.findOne({
      where: {
        carId,
        status: "confirmed",
        [Op.or]: [
          { startDate: { [Op.between]: [startDate, endDate] } },
          { endDate: { [Op.between]: [startDate, endDate] } },
          {
            [Op.and]: [
              { startDate: { [Op.lte]: startDate } },
              { endDate: { [Op.gte]: endDate } },
            ],
          },
        ],
      },
      transaction,
    });

    if (conflict) {
      await transaction.rollback();
      return res.status(409).json({ message: "Car already booked for selected dates" });
    }

    const booking = await Booking.create({ userId, carId, startDate, endDate }, { transaction });
    await transaction.commit();

    res.status(201).json({ message: "Booking confirmed", booking });
  } catch (err) {
    await transaction.rollback();
    res.status(500).json({ error: err.message });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const userId = req.user.id;
    const bookings = await Booking.findAll({
      where: { userId },
      include: [{ model: Car }],
    });
    res.json({ total: bookings.length, bookings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByPk(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    booking.status = "cancelled";
    await booking.save();
    res.json({ message: "Booking cancelled successfully", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
