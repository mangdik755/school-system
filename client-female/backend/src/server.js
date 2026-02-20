import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";

import webhookRoutes from "./routes/webhookRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/webhook", webhookRoutes);
app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
  res.send("Client Female Running...");
});

app.listen(process.env.PORT, () => {
  console.log(`Client Female running on port ${process.env.PORT}`);
});
