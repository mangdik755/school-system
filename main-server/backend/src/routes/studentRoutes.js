import express from "express";
import {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  syncStudentsByGender, // <-- Pastikan ini di-import
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/", getStudents);
router.get("/:id", getStudentById);
router.post("/", createStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

// --- TAMBAHKAN ROUTE SINKRONISASI INI ---
router.get("/sync/:gender", syncStudentsByGender);

export default router;