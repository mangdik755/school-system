import Student from "../models/Student.js";
import axios from "axios";

/* =========================
   CREATE
========================= */
export const createStudent = async (req, res) => {
  try {
    const { name, age, gender, className } = req.body;

    const student = await Student.create({
      name,
      age,
      className,
      gender: gender.toLowerCase(),
    });

    console.log("Student created:", student);

    // ===== WEBHOOK =====
    if (student.gender === "male") {
      try {
        await axios.post(process.env.CLIENT_1_WEBHOOK, {
          action: "create",
          student: student,
        });
        console.log("Sent to Male Service");
      } catch (err) {
        console.error("Male webhook failed:", err.message);
      }
    }

    if (student.gender === "female") {
      try {
        await axios.post(process.env.CLIENT_2_WEBHOOK, {
          action: "create",
          student: student,
        });
        console.log("Sent to Female Service");
      } catch (err) {
        console.error("Female webhook failed:", err.message);
      }
    }

    res.status(201).json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

/* =========================
   GET ALL
========================= */
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   GET BY ID
========================= */
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   UPDATE
========================= */
export const updateStudent = async (req, res) => {
  try {
    const { name, age, gender, className } = req.body;

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      {
        name,
        age,
        className,
        gender: gender.toLowerCase(),
      },
      { new: true }
    );

    console.log("Student updated:", updatedStudent);

    // ===== WEBHOOK =====
    if (updatedStudent.gender === "male") {
      try {
        await axios.post(process.env.CLIENT_1_WEBHOOK, {
          action: "update",
          student: updatedStudent,
        });
        console.log("Update sent to Male Service");
      } catch (err) {
        console.error("Male update webhook failed:", err.message);
      }
    }

    if (updatedStudent.gender === "female") {
      try {
        await axios.post(process.env.CLIENT_2_WEBHOOK, {
          action: "update",
          student: updatedStudent,
        });
        console.log("Update sent to Female Service");
      } catch (err) {
        console.error("Female update webhook failed:", err.message);
      }
    }

    res.json(updatedStudent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   DELETE
========================= */
export const deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);

    // ===== WEBHOOK =====
    try {
      await axios.post(process.env.CLIENT_1_WEBHOOK, {
        action: "delete",
        studentId: req.params.id,
      });
    } catch (err) {
      console.error("Male delete webhook failed:", err.message);
    }

    try {
      await axios.post(process.env.CLIENT_2_WEBHOOK, {
        action: "delete",
        studentId: req.params.id,
      });
    } catch (err) {
      console.error("Female delete webhook failed:", err.message);
    }

    res.json({ message: "Student deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
