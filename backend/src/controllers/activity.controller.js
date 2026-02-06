import { Activity } from "../models/activity.models.js";
import asyncHandler from "../utils/async-handler.js";
import { ApiError } from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";


const createActivity = asyncHandler(async (req, res) => {
  if (req.user.role !== "admin") {
    throw new ApiError(403, "Admin access only");
  }

  const { title, description, date, location } = req.body;

  if (!title || !description || !date || !location) {
    throw new ApiError(400, "All fields are required");
  }

  const activity = await Activity.create({
    title,
    description,
    date,
    location,
    createdBy: req.user._id
  });

  return res.status(201).json(
    new ApiResponse(201, activity, "Activity created successfully")
  );
});


const getAllActivities = asyncHandler(async (req, res) => {
  const activities = await Activity.find().sort({ date: 1 });

  return res.status(200).json(
    new ApiResponse(200, activities, "Activities fetched successfully")
  );
});


const getActivityById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const activity = await Activity.findById(id);

  if (!activity) {
    throw new ApiError(404, "Activity not found");
  }

  return res.status(200).json(
    new ApiResponse(200, activity, "Activity fetched successfully")
  );
});

export {
  createActivity,
  getAllActivities,
  getActivityById
};
