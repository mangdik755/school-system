import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: String,
    age: Number,
    gender: String,
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
