import { Router } from "express";
import {
  createActivity,
  getAllActivities,
  getActivityById
} from "../controllers/activity.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();


router.post("/", verifyJWT, createActivity);


router.get("/", getAllActivities);
router.get("/:id", getActivityById);

export default router;
