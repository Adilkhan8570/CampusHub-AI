import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";
import notificationRoutes from "./routes/notification.routes.js";
import authRoutes from "./routes/auth.routes.js";
import noteRoutes from "./routes/note.routes.js";
import userRoutes from "./routes/user.routes.js";

import {
  errorHandler,
  notFound,
} from "./middlewares/errorHandler.js";

const app = express();

/* =====================================
            Security
===================================== */

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests, please try again later",
  },
});

app.use("/api", apiLimiter);

/* =====================================
            Body Parser
===================================== */

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

app.use(cookieParser());
app.use(mongoSanitize());
app.use(
    "/api/notifications",
    notificationRoutes
);
/* =====================================
            Health Check
===================================== */

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "CampusHub AI API is running",
  });
});

/* =====================================
              API Routes
===================================== */

app.use("/api/auth", authRoutes);

app.use("/api/notes", noteRoutes);

app.use("/api/users", userRoutes);

/* =====================================
          Error Handling
===================================== */

app.use(notFound);

app.use(errorHandler);

export default app;