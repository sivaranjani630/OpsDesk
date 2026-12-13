
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";

const app = express();

app.use(cors());
app.use(express.json());

const testSecret = process.env.JWT_SECRET || "test-secret";

// Health endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "OpsDesk API is running!"
  });
});

// Login validation endpoint
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required"
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid email or password"
  });
});

// Protected endpoint with JWT verification
app.get("/api/protected", (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authentication required"
    });
  }

  try {
    jwt.verify(
      authHeader.split(" ")[1],
      testSecret
    );

    return res.status(200).json({ success: true });
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
});

// API Tests
describe("OpsDesk API Tests", () => {

  it("should return API health status", async () => {
    const response = await request(app).get("/api/health");

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
  });

  it("should reject login with missing credentials", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "" });

    assert.equal(response.status, 400);
  });

  it("should reject invalid login credentials", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "wrong@example.com",
        password: "wrongpassword"
      });

    assert.equal(response.status, 401);
  });

  it("should block requests without authentication", async () => {
    const response = await request(app).get("/api/protected");

    assert.equal(response.status, 401);
  });

  it("should reject an invalid JWT token", async () => {
    const response = await request(app)
      .get("/api/protected")
      .set("Authorization", "Bearer invalid-token");

    assert.equal(response.status, 401);
  });

  it("should accept a valid JWT token", async () => {
    const token = jwt.sign(
      { id: "test-user" },
      testSecret
    );

    const response = await request(app)
      .get("/api/protected")
      .set("Authorization", `Bearer ${token}`);

    assert.equal(response.status, 200);
  });

  it("should reject an expired JWT token", async () => {
    const token = jwt.sign(
      {
        id: "test-user",
        exp: Math.floor(Date.now() / 1000) - 10
      },
      testSecret
    );

    const response = await request(app)
      .get("/api/protected")
      .set("Authorization", `Bearer ${token}`);

    assert.equal(response.status, 401);
  });

});
