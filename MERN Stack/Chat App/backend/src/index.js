import express from "express";
import "dotenv/config";
import { connectDB } from "./lib/db.js";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";

const app = express();

const PORT = process.env.PORT || 3000;
const FRENTEND_URL = process.env.FRENTEND_URL;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: FRENTEND_URL, credentials: true }));
app.use(clerkMiddleware());

// Home Route
app.get("/", (req, res) => {
  res.status(200).send("Chatly Server is Running!");
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
