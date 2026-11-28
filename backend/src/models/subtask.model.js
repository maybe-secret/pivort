import mongoose from "mongoose";

const subtaskSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true,
        required: [true, "Subtask title is required"],
    },
    is_completed: {
        type: Boolean,
        default: false,
    },
    todo_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Todo",
        required: true
    }
}, { timestamps: true });

export const Subtask = mongoose.model("Subtask", subtaskSchema);    