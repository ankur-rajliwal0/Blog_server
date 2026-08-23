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
app.use(cors());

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

// TEST
app.get("/", (req, res) => {
  res.json({
    message:
      "Blog API is running",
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