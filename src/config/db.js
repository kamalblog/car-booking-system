import { Sequelize } from "sequelize";
import dotenv from "dotenv";
if (process.env.NODE_ENV === "test") dotenv.config({ path: ".env.test" });
else dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || "bookingsystem",
  process.env.DB_USER || "root",
  process.env.DB_PASS || "",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: false,
  }
);

export default sequelize;
