import { Volunteer } from "../models/volunteer.models.js";
import asyncHandler from "../utils/async-handler.js";
import { ApiError } from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

/**
 * PUBLIC: Register Volunteer
 * POST /api/volunteers
 */
const registerVolunteer = asyncHandler(async (req, res) => {
  const { name, email, phone, interests } = req.body;

  if (!name || !email || !phone) {
    throw new ApiError(400, "Name, email, and phone are required");
  }

  const volunteer = await Volunteer.create({
    name,
    email,
    phone,
    interests
  });

  return res.status(201).json(
    new ApiResponse(201, volunteer, "Volunteer registered successfully")
  );
});

/**
 * ADMIN: Get All Volunteers
 * GET /api/volunteers
 */
const getAllVolunteers = asyncHandler(async (req, res) => {
  if (req.user.role !== "admin") {
    throw new ApiError(403, "Admin access only");
  }

  const volunteers = await Volunteer.find().sort({ createdAt: -1 });

  return res.status(200).json(
    new ApiResponse(200, volunteers, "Volunteers fetched successfully")
  );
});

export {
  registerVolunteer,
  getAllVolunteers
};
