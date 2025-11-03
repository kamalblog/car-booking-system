import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import sequelize from "./src/config/db.js";
import { swaggerSpec, swaggerUi } from "./src/config/swagger.js";
import { seedData } from "./src/seed/seed.js";
import authRoutes from "./src/routes/auth.routes.js";
import carRoutes from "./src/routes/car.routes.js";
import bookingRoutes from "./src/routes/booking.routes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/auth", authRoutes);
app.use("/cars", carRoutes);
app.use("/bookings", bookingRoutes);


const startServer = async () => {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  await seedData();
  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

if (process.env.NODE_ENV !== "test") {
  startServer();
}

export default app;