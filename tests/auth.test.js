import request from "supertest";
import app from "../server.js";
import { resetDB } from "./testHelpers.js";

beforeAll(async () => {
  await resetDB();
});

describe("Auth APIs", () => {
  test("register & login", async () => {
    const reg = await request(app).post("/auth/register").send({
      name: "Tester",
      email: "tester@test.com",
      password: "123456"
    });
    expect(reg.status).toBe(201);

    const login = await request(app).post("/auth/login").send({
      email: "tester@test.com",
      password: "123456"
    });
    expect(login.status).toBe(200);
    expect(login.body).toHaveProperty("token");
  });
});
