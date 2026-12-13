
import express from "express";
import {
  createIncident,
  getIncidents,
  updateIncidentStatus
} from "../controllers/incidentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All incident routes require login
router.use(protect);

// Report an incident
router.post("/", createIncident);

// View incidents
router.get("/", getIncidents);

// Update incident status
router.patch("/:id/status", updateIncidentStatus);

export default router;
