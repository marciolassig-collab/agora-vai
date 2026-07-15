const request = require("supertest");
const app = require("../app");

test("GET /games deve retornar status 200", async () => {
    const response = await request(app).get("/api/games");
    expect(response.statusCode).toBe(200);
  })