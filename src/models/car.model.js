import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Car = sequelize.define("Car", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  plateNumber:{ type: DataTypes.STRING },
  make:{ type: DataTypes.STRING },
  model: { type: DataTypes.STRING },
  type: { type: DataTypes.STRING },
  pricePerDay: { type: DataTypes.DECIMAL(10, 2) },
  available: { type: DataTypes.BOOLEAN, defaultValue: true },
  city: { type: DataTypes.STRING },
}, { timestamps: true });


         
export default Car;
