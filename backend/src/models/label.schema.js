import mongoose from 'mongoose';

const labelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Label name is required"],
        trim: true,
        maxLength: [20, "Label name can not exceed 20 characters"]
    },
    color: {
        type: String,
        default: null,
    },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

export const Label = mongoose.model("Label", labelSchema);