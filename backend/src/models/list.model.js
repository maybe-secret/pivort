import mongoose from 'mongoose';

const listSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "List title is required"],
        trim: true,
        maxLength: [50, "List title can not exceed 50 characters"]
    },
    color: {
        type: String,
        default: null,
    },
    emoji: {
        type: String,
        default: "📋",
    },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

export const List = mongoose.model("List", listSchema);
