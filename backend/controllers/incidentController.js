
import { z } from "zod";
import Incident from "../models/Incident.js";
import Service from "../models/service.js";
import Shift from "../models/Shift.js";

const incidentSchema = z.object({
  title: z.string().trim().min(3).max(150),
  description: z.string().trim().min(5).max(1000),
  service: z.string().regex(/^[0-9a-fA-F]{24}$/),
  severity: z.enum(["low", "medium", "high", "critical"]).optional()
});

// Report incident and automatically assign on-duty engineer
export const createIncident = async (req, res) => {
  try {
    const result = incidentSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.error.issues[0].message
      });
    }

    const { title, description, service, severity } = result.data;

    const activeService = await Service.findOne({
      _id: service,
      isActive: true
    });

    if (!activeService) {
      return res.status(404).json({
        success: false,
        message: "Active service not found"
      });
    }

    const now = new Date();

    const currentShift = await Shift.findOne({
      service,
      status: "scheduled",
      startTime: { $lte: now },
      endTime: { $gt: now }
    }).sort({ startTime: 1 });

    if (!currentShift) {
      return res.status(409).json({
        success: false,
        message: "No engineer is currently on duty for this service"
      });
    }

    const incident = await Incident.create({
      title,
      description,
      service,
      severity: severity || "medium",
      reportedBy: req.user._id,
      assignedTo: currentShift.engineer
    });

    return res.status(201).json({
      success: true,
      message: "Incident reported and assigned successfully",
      incident
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to report incident"
    });
  }
};

// Get incidents according to user role
export const getIncidents = async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === "engineer") {
      filter = {
        $or: [
          { reportedBy: req.user._id },
          { assignedTo: req.user._id }
        ]
      };
    }

    const incidents = await Incident.find(filter)
      .populate("service", "name")
      .populate("reportedBy", "name email")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: incidents.length,
      incidents
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch incidents"
    });
  }
};

// Update incident status
export const updateIncidentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = [
      "open",
      "investigating",
      "resolved",
      "closed"
    ];

    if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid incident ID"
      });
    }

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid incident status"
      });
    }

    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    const isManager = ["admin", "manager"].includes(req.user.role);

    const isAssignedEngineer =
      incident.assignedTo?.toString() === req.user._id.toString();

    if (!isManager && !isAssignedEngineer) {
      return res.status(403).json({
        success: false,
        message: "You cannot update this incident"
      });
    }

    if (status === "closed" && !isManager) {
      return res.status(403).json({
        success: false,
        message: "Only managers can close incidents"
      });
    }

    incident.status = status;

    if (status === "resolved") {
      incident.resolvedAt = new Date();
    } else {
      incident.resolvedAt = null;
    }

    await incident.save();

    return res.status(200).json({
      success: true,
      message: "Incident status updated successfully",
      incident
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update incident"
    });
  }
};
