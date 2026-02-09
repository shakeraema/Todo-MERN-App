import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    title: String,
    completed: { type: Boolean, default: false },
    completedAt: { type: Date, default: null },
    
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true } // createdAt, updatedAt
);

export default mongoose.model("Todo", todoSchema);
