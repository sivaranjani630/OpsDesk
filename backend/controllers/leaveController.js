
import Leave from "../models/Leave.js";
import Shift from "../models/Shift.js";
import User from "../models/User.js";
import { z } from "zod";

// Validate leave request details
const createLeaveSchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  reason: z.string().trim().min(1).max(500)
});

// Find a pending leave request
const findPendingLeave = async (id) => {
  if (!/^[0-9a-fA-F]{24}$/.test(id)) {
    return null;
  }

  return Leave.findOne({ _id: id, status: "pending" });
};

// Check for scheduled shifts during leave
const findOverlappingShifts = async (engineerId, startDate, endDate) => {
  return Shift.find({
    engineer: engineerId,
    status: "scheduled",
    startTime: { $lt: endDate },
    endTime: { $gt: startDate }
  });
};

// Submit a leave request
export const createLeave = async (req, res) => {
  try {
    const result = createLeaveSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid leave details",
        errors: result.error.issues
      });
    }

    const { startDate, endDate, reason } = result.data;
    const engineer = req.user._id;

    // Check date range
    if (startDate >= endDate) {
      return res.status(400).json({
        success: false,
        message: "End date must be after start date"
      });
    }

    // Confirm engineer account is active
    const user = await User.findById(engineer);

    if (!user || user.role !== "engineer" || !user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Only active engineers can submit leave requests"
      });
    }

    const leave = await Leave.create({
      engineer,
      startDate,
      endDate,
      reason,
      status: "pending"
    });

    return res.status(201).json({
      success: true,
      message: "Leave request submitted successfully",
      leave
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to submit leave request"
    });
  }
};

// Get the logged-in engineer's leave requests
export const getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({
      engineer: req.user._id
    }).sort({ startDate: -1 });

    return res.status(200).json({
      success: true,
      count: leaves.length,
      leaves
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch leave requests"
    });
  }
};

// Get all leave requests (admin and manager)
export const getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate("engineer", "name email")
      .populate("approvedBy", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: leaves.length,
      leaves
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch leave requests"
    });
  }
};

// Approve a leave request
export const approveLeave = async (req, res) => {
  try {
    const leave = await findPendingLeave(req.params.id);

    if (!leave) {
      return res.status(404).json({
        success: false,
        message: "Leave request not found or not pending"
      });
    }

    // Check whether shifts overlap with requested leave
    const overlappingShifts = await findOverlappingShifts(
      leave.engineer,
      leave.startDate,
      leave.endDate
    );

    if (overlappingShifts.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Cannot approve leave. Arrange shift coverage first.",
        overlappingShifts
      });
    }

    leave.status = "approved";
    leave.approvedBy = req.user._id;
    leave.approvedAt = new Date();

    await leave.save();

    return res.status(200).json({
      success: true,
      message: "Leave request approved successfully",
      leave
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to approve leave request"
    });
  }
};

// Reject a leave request
export const rejectLeave = async (req, res) => {
  try {
    const leave = await findPendingLeave(req.params.id);

    if (!leave) {
      return res.status(404).json({
        success: false,
        message: "Leave request not found or not pending"
      });
    }

    leave.status = "rejected";
    leave.approvedBy = req.user._id;
    leave.approvedAt = new Date();

    await leave.save();

    return res.status(200).json({
      success: true,
      message: "Leave request rejected successfully",
      leave
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to reject leave request"
    });
  }
};
