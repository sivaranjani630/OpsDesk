
import User from "../models/User.js";

export const getEngineers = async (req, res) => {
  try {
    const engineers = await User.find({
      role: "engineer",
      isActive: true
    }).select("name email");

    return res.status(200).json({
      success: true,
      engineers
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch engineers"
    });
  }
};
