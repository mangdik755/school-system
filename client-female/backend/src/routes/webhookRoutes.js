import express from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = express.Router();

router.post("/female", async (req, res) => {
  console.log("Webhook received (female):", req.body);

  const { action, student, studentId } = req.body;

  try {
    // CREATE / UPDATE
    if (action === "create" || action === "update") {
      if (student.gender === "female") {
        await Student.findOneAndUpdate(
          { _id: new mongoose.Types.ObjectId(student._id) },
          {
            _id: new mongoose.Types.ObjectId(student._id),
            name: student.name,
            gender: student.gender,
            className: student.className,
            age: student.age,
          },
          { upsert: true, returnDocument: "after" }
        );

        console.log("Saved/Updated Female Student");
      } else {
        // Kalau gender berubah jadi male, hapus dari DB female
        await Student.findByIdAndDelete(student._id);
        console.log("Deleted because not female");
      }
    }

    // DELETE
    if (action === "delete") {
      await Student.findByIdAndDelete(studentId);
      console.log("Deleted from female DB");
    }

    res.json({ message: "Webhook processed (female)" });
  } catch (error) {
    console.log("Webhook Error (female):", error.message);
    res.status(500).json({ message: error.message });
  }
});

export default router;
