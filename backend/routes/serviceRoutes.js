import express from "express";

import {
  createService,
  getServices,
  updateService,
  deleteService
} from "../controllers/serviceController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", getServices);

router.post(
  "/",
  authorize("admin", "manager"),
  createService
);

router.put(
  "/:id",
  authorize("admin", "manager"),
  updateService
);

router.delete(
  "/:id",
  authorize("admin"),
  deleteService
);

export default router;