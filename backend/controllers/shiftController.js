
import Shift from "../models/Shift.js";
import User from "../models/User.js";
import Service from "../models/service.js";
import { z } from "zod";

const shiftSchema = z.object({
  engineer: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid engineer ID"),
  service: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid service ID"),
  startTime: z.coerce.date(),
  endTime: z.coerce.date()
});

// Create a new shift
export const createShift = async (req, res) => {
  try {
    const result = shiftSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid shift details",
        errors: result.error.issues
      });
    }

    const { engineer, service, startTime, endTime } = result.data;

    if (startTime >= endTime) {
      return res.status(400).json({
        success: false,
        message: "End time must be after start time"
      });
    }

    const user = await User.findOne({
      _id: engineer,
      role: "engineer",
      isActive: true
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Active engineer not found"
      });
    }

    const existingService = await Service.findOne({
      _id: service,
      isActive: true
    });

    if (!existingService) {
      return res.status(404).json({
        success: false,
        message: "Active service not found"
      });
    }

    // Check for overlapping shifts
    const overlappingShift = await Shift.findOne({
      engineer,
      status: { $ne: "cancelled" },
      startTime: { $lt: endTime },
      endTime: { $gt: startTime }
    });

    if (overlappingShift) {
      return res.status(409).json({
        success: false,
        message: "Engineer already has a shift during this time"
      });
    }

    const shift = await Shift.create({
      engineer,
      service,
      startTime,
      endTime
    });

    return res.status(201).json({
      success: true,
      message: "Shift created successfully",
      shift
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create shift"
    });
  }
};

// Get all shifts
export const getShifts = async (req, res) => {
  try {
    const shifts = await Shift.find()
      .populate("engineer", "name email")
      .populate("service", "name")
      .sort({ startTime: 1 });

    return res.status(200).json({
      success: true,
      count: shifts.length,
      shifts
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch shifts"
    });
  }
};
