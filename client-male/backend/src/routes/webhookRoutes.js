import express from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = express.Router();

router.post("/male", async (req, res) => {
  console.log("Webhook received:", req.body);

  const { action, student, studentId } = req.body;

  try {
    // CREATE / UPDATE
    if (action === "create" || action === "update") {
      if (student.gender === "male") {

        await Student.findOneAndUpdate(
          { _id: new mongoose.Types.ObjectId(student._id) },
          {
            _id: new mongoose.Types.ObjectId(student._id),
            name: student.name,
            gender: student.gender,
            className: student.className,
            age: student.age,
          },
          { upsert: true, new: true }
        );

        console.log("Saved/Updated Male Student");

      } else {
        // Kalau gender berubah jadi female, hapus dari DB male
        await Student.findByIdAndDelete(student._id);
        console.log("Deleted because not male");
      }
    }

    // DELETE
    if (action === "delete") {
      await Student.findByIdAndDelete(studentId);
      console.log("Deleted from male DB");
    }

    res.json({ message: "Webhook processed (male)" });

  } catch (error) {
    console.log("Webhook Error:", error.message);
    res.status(500).json({ message: error.message });
  }
});

export default router;
