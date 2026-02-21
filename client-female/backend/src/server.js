import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import axios from "axios"; // Tambahkan axios untuk sync
import Student from "./models/Student.js"; // Import model Student
import webhookRoutes from "./routes/webhookRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();
const app = express();

app.use(cors()); 
app.use(express.json());

app.use("/api/webhook", webhookRoutes);
app.use("/api/students", studentRoutes);

// --- LOGIKA AUTO-SYNC (TAHAN BANTING) ---
const syncWithMainServer = async () => {
  try {
    console.log("Memulai sinkronisasi otomatis (Female) dengan Main Server...");
    
    // Ambil data khusus 'female' dari Main Server (Port 5000)
    const response = await axios.get("http://localhost:5000/api/students/sync/female");
    const mainData = response.data;

    // Masukkan/Update ke DB lokal agar sama persis
    for (const student of mainData) {
      await Student.findOneAndUpdate(
        { _id: student._id },
        student,
        { upsert: true, new: true }
      );
    }
    console.log(`✅ Sinkronisasi Selesai: ${mainData.length} data berhasil diperbarui.`);
  } catch (error) {
    console.log("⚠️ Gagal sinkronisasi otomatis:", error.message);
  }
};

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Client Female MongoDB Connected");
    syncWithMainServer(); // Jalankan sinkronisasi setelah DB nyala
  })
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 7001;
app.listen(PORT, () => console.log(`Client Female running on port ${PORT}`));