import { Router } from "express";
import { chatWithGemini } from "../controllers/chatbot.controller.js";

const router = Router();

router.post("/", chatWithGemini);

export default router;
