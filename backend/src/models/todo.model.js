import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      maxLength: [30, "title can exceed 30 characters"],
      trim: true,
    },
    description: {
      type: String,
      maxLength: [100, "description can exceed 100 characters"],
    },
    is_completed: {
      type: Boolean,
      default: false,
    },
    is_important: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    due_date: {
      type: String,
      default: null,
    },
    reminder_at: {
      type: Date,
      default: null,
    },
    reminder_sent: {
      type: Boolean,
      default: false,
    },
    subtasks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subtask",
      },
    ],
    list_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "List",
      default: null,
    },
    author_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export const Todo = mongoose.model("Todo", todoSchema);
