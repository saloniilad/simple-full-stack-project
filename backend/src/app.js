import express from "express";
import cors from "cors";

import authRouter from "./routes/auth.routes.js";
import activityRouter from "./routes/activity.routes.js";
import volunteerRouter from "./routes/volunteer.routes.js";
import chatbotRouter from "./routes/chatbot.routes.js";


const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS config
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// Routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/activities", activityRouter);
app.use("/api/v1/volunteers", volunteerRouter);
app.use("/api/v1/chatbot", chatbotRouter);
// app.use("/api/v1/healthcheck", healthCheckRouter);

// Root
app.get("/", (req, res) => {
  res.send("NGO Backend is running 🚀");
});

export default app;
