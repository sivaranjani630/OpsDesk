import express from "express";

import {
  createLeave,
  getMyLeaves,
  getAllLeaves,
  approveLeave,
  rejectLeave
} from "../controllers/leaveController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// All leave routes require authentication
router.use(protect);

// Engineers can submit leave and view their own requests
router.post("/", createLeave);
router.get("/my", getMyLeaves);

// Admins and managers can view all leave requests
router.get("/", getAllLeaves);

// Only admins and managers can approve or reject
router.post("/:id/approve", authorize("admin", "manager"), approveLeave);
router.post("/:id/reject", authorize("admin", "manager"), rejectLeave);

export default router;
