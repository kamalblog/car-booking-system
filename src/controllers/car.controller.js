import { Car } from "../models/index.js";

export const getCars = async (req, res) => {
  const cars = await Car.findAll();
  res.json({ cars });
};

export const addCar = async (req, res) => {
  const { plateNumber, make, model, type, pricePerDay, city } = req.body;
  const car = await Car.create({ plateNumber, make, model, type, pricePerDay, city });
  res.status(201).json({ message: "Car added successfully", car });
};
