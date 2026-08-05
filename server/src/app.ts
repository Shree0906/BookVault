import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import errorHandler from "./middleware/error.middleware";

import authRoutes from "./routes/auth/auth.routes";
import bookRoutes from "./routes/books/book.routes";
import catalogRoutes from "./routes/catalog/catalog.routes";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running.",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/catalog", catalogRoutes);

app.use(errorHandler);

export default app;