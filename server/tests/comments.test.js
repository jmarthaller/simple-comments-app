import request from "supertest";
import { describe, expect, test } from "vitest";
import { createApp } from "../src/app.js";
import { createDatabase } from "../src/database.js";

function createTestServer() {
  const database = createDatabase(":memory:");
  const app = createApp(database);

  return { app, database };
}

describe("GET /api/comments", () => {
  test("returns comments", async () => {
    const { app, database } = createTestServer();

    const response = await request(app).get("/api/comments");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);

    database.close();
  });
});

describe("POST /api/comments", () => {
  test("creates an Admin comment", async () => {
    const { app, database } = createTestServer();

    const response = await request(app)
      .post("/api/comments")
      .send({ text: "Test comment" });

    expect(response.status).toBe(201);
    expect(response.body.author).toBe("Admin");
    expect(response.body.text).toBe("Test comment");
    expect(response.body.likes).toBe(0);

    database.close();
  });

  describe("PATCH /api/comments/:id", () => {
    test("", async () => {

    })
  });
  describe("DELETE /api/comments/:id", () => {
    test("", async () => {

    })
  });
});
