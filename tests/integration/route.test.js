const request = require("supertest");
const createApp = require("../../app");

const app = createApp();

test("GET /api/hex-to-rgb palauttaa rgb oikein", async () => {
  const res = await request(app).get("/api/hex-to-rgb?hex=%23ff00aa");
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ input: "#ff00aa", r: 255, g: 0, b: 170 });
});

test("POST /api/hex-to-rgb palauttaa rgb oikein", async () => {
  const res = await request(app)
    .post("/api/hex-to-rgb")
    .send({ hex: "#0f0" });

  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ input: "#0f0", r: 0, g: 255, b: 0 });
});

test("virheellinen hex antaa 400", async () => {
  const res = await request(app).get("/api/hex-to-rgb?hex=%23zzzzzz");
  expect(res.statusCode).toBe(400);
  expect(res.body).toEqual({ error: "Invalid hex color" });
});