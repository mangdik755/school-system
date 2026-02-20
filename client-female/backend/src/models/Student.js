import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: String,
    gender: String,
    className: String,
    age: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
