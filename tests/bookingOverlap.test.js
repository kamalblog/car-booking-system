import request from "supertest";
import app from "../server.js";
import { resetDB, seedTestData, loginAndGetToken } from "./testHelpers.js";

let userToken;
beforeAll(async () => {
  await resetDB();
  const { admin, user } = await seedTestData();
  userToken = await loginAndGetToken("user@test.com");
});

test("prevent overlapping bookings", async () => {
  // create initial booking by user
  const r1 = await request(app)
    .post("/bookings")
    .set("Authorization", `Bearer ${userToken}`)
    .send({ carId: 1, startDate: "2025-12-01", endDate: "2025-12-05" });
  expect(r1.status).toBe(201);

  // attempt overlapping booking
  const r2 = await request(app)
    .post("/bookings")
    .set("Authorization", `Bearer ${userToken}`)
    .send({ carId: 1, startDate: "2025-12-03", endDate: "2025-12-06" });

  expect(r2.status).toBe(409); // conflict
});
