
import express from "express";

import {
  createShift,
  getShifts
} from "../controllers/shiftController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", getShifts);

router.post(
  "/",
  authorize("admin", "manager"),
  createShift
);

export default router;
