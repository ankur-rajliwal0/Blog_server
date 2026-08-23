import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";

dotenv.config();

const app = express();

// DATABASE
connectDB();

// MIDDLEWARE
const allowedOrigins = [
  "http://localhost:5173",
  "https://blog-client-qd9b-eta.vercel.app/",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(cookieParser());

// ROUTES
app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/blogs",
  blogRoutes
);

app.use(
  "/api/categories",
  categoryRoutes
);

app.use(
  "/api/comments",
  commentRoutes
);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Blog API is healthy",
   
  });
});

// ERROR HANDLER
app.use(
  (err, req, res, next) => {
    console.error(err);

    res.status(500).json({
      message:
        err.message ||
        "Server error",
    });
  }
);

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});