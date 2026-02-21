import Student from "../models/Student.js";
import axios from "axios"; 

// URL Webhook untuk masing-masing Client
const WEBHOOK_MALE = "http://localhost:6001/api/webhook/male";
const WEBHOOK_FEMALE = "http://localhost:7001/api/webhook/female";

// 1. Ambil semua data siswa
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Ambil satu data siswa berdasarkan ID
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Siswa tidak ditemukan" });
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Tambah data siswa baru
export const createStudent = async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    const savedStudent = await newStudent.save();

    try {
      if (savedStudent.gender === "male") {
        await axios.post(WEBHOOK_MALE, { action: "create", student: savedStudent });
        console.log("✅ Webhook Create terkirim ke Client Male");
      } else if (savedStudent.gender === "female") {
        await axios.post(WEBHOOK_FEMALE, { action: "create", student: savedStudent });
        console.log("✅ Webhook Create terkirim ke Client Female");
      }
    } catch (err) {
      console.log("⚠️ Gagal kirim webhook create:", err.message);
    }

    res.status(201).json(savedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 4. Update data siswa
export const updateStudent = async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedStudent) return res.status(404).json({ message: "Data tidak ditemukan" });

    try {
      await axios.post(WEBHOOK_MALE, { action: "update", student: updatedStudent });
      await axios.post(WEBHOOK_FEMALE, { action: "update", student: updatedStudent });
      console.log("✅ Webhook Update terkirim ke Male & Female Server");
    } catch (err) {
      console.log("⚠️ Gagal kirim webhook update:", err.message);
    }

    res.status(200).json(updatedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 5. Hapus data siswa
export const deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) return res.status(404).json({ message: "Data tidak ditemukan" });

    try {
      const payload = { action: "delete", studentId: req.params.id };
      await axios.post(WEBHOOK_MALE, payload);
      await axios.post(WEBHOOK_FEMALE, payload);
      console.log("✅ Webhook Delete terkirim ke Male & Female Server");
    } catch (err) {
      console.log("⚠️ Gagal kirim webhook delete:", err.message);
    }

    res.status(200).json({ message: "Data siswa berhasil dihapus!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- TAMBAHKAN FUNGSI SINKRONISASI INI ---
// 6. Sinkronisasi data berdasarkan Gender (Tahan Banting)
export const syncStudentsByGender = async (req, res) => {
  try {
    const { gender } = req.params;
    const students = await Student.find({ gender: gender });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};