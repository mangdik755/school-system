import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import webhookRoutes from "./routes/webhookRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();
const app = express();

app.use(cors()); // Satpam izin akses
app.use(express.json());

app.use("/api/webhook", webhookRoutes);
app.use("/api/students", studentRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Client Female MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 7001;
app.listen(PORT, () => console.log(`Client Female running on port ${PORT}`));