
import Service from "../models/service.js";
import Shift from "../models/Shift.js";
import Incident from "../models/Incident.js";
import { z } from "zod";

// Validate service details
const serviceSchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(500).optional()
});

const isValidId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

// Create service
export const createService = async (req, res) => {
  try {
    const result = serviceSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid service details",
        errors: result.error.issues
      });
    }

    const service = await Service.create(result.data);

    return res.status(201).json({
      success: true,
      message: "Service created successfully",
      service
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Service already exists"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create service"
    });
  }
};

// Get all services
export const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: services.length,
      services
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch services"
    });
  }
};

// Update service
export const updateService = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID"
      });
    }

    const result = serviceSchema.partial().safeParse(req.body);

    if (!result.success || Object.keys(result.data || {}).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid update details"
      });
    }

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      result.data,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service updated successfully",
      service
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Service name already exists"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update service"
    });
  }
};

// Delete service
export const deleteService = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID"
      });
    }

    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    const [existingShift, existingIncident] = await Promise.all([
      Shift.exists({ service: req.params.id }),
      Incident.exists({ service: req.params.id })
    ]);

    if (existingShift || existingIncident) {
      return res.status(409).json({
        success: false,
        message: "Cannot delete a service linked to shifts or incidents"
      });
    }

    await Service.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Service deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete service"
    });
  }
};
