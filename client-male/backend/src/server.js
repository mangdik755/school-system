import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors"; // <--- 1. IMPORT CORS DI SINI
import webhookRoutes from "./routes/webhookRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

const app = express();

app.use(cors()); // <--- 2. PASANG CORS DI SINI (Harus sebelum rute API)
app.use(express.json());

app.use("/api/webhook", webhookRoutes);
app.use("/api/students", studentRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Client Male MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 6001;

app.listen(PORT, () => {
  console.log(`Client Male running on port ${PORT}`);
});