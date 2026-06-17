import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },

    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },

    dueDate: {
      type: Date,
    },
  },
);

export default mongoose.model("Task", taskSchema);
