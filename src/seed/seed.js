import bcrypt from "bcryptjs";
import { User, Car } from "../models/index.js";

export const seedData = async () => {
  try {
    const userCount = await User.count();
    if (userCount === 0) {
      const password = await bcrypt.hash("123456", 10);
      await User.bulkCreate([
        { name: "Admin User", email: "admin@example.com", password, role: "admin" },
        { name: "Regular User", email: "user@example.com", password, role: "user" },
      ]);
      console.log(" Users seeded");
    }

    const carCount = await Car.count();
    if (carCount === 0) {
      await Car.bulkCreate([

        {
          plateNumber: "MH12AB1234",
          make: "Toyota",
          model: "Innova",
          type: "SUV",
          pricePerDay: 2500,
          city: "Mumbai",
          
        },
        {
          plateNumber: "DL09XY9876",
          make: "Hyundai",
          model: "i20",
          type: "Hatchback",
          pricePerDay: 1500,
          city: "Delhi",
         
        },
        {
          plateNumber: "KA05MN3456",
          make: "Skoda",
          model: "Octavia",
          type: "Sedan",
          pricePerDay: 2200,
          city: "Bangalore",
          
        },
      ]);
      console.log("Cars seeded");
    }
  } catch (err) {
    console.error(" Seeding failed:", err.message);
  }
};
