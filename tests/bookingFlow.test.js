import request from "supertest";
import app from "../server.js";
import { resetDB, seedTestData, loginAndGetToken } from "./testHelpers.js";

let token;
let bookingId;

beforeAll(async () => {
  await resetDB();
  await seedTestData();
  token = await loginAndGetToken("user@test.com");
});

test("book and cancel flow", async () => {
  const create = await request(app)
    .post("/bookings")
    .set("Authorization", `Bearer ${token}`)
    .send({ carId: 2, startDate: "2026-01-10", endDate: "2026-01-12" });

  expect(create.status).toBe(201);
  bookingId = create.body.booking.id;

  const cancel = await request(app)
    .put(`/bookings/${bookingId}/cancel`)
    .set("Authorization", `Bearer ${token}`);

  expect(cancel.status).toBe(200);
  expect(cancel.body.booking.status).toBe("cancelled");
});
