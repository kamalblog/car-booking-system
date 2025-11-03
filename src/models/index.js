import sequelize from "../config/db.js";
import User from "./user.model.js";
import Car from "./car.model.js";
import Booking from "./booking.model.js";

User.hasMany(Booking, { foreignKey: "userId" });
Booking.belongsTo(User, { foreignKey: "userId" });

Car.hasMany(Booking, { foreignKey: "carId" });
Booking.belongsTo(Car, { foreignKey: "carId" });

export { sequelize, User, Car, Booking };
