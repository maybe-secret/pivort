import mongoose from 'mongoose';

const todoLabelSchema = new mongoose.Schema({
    todo_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Todo",
        required: true
    },
    label_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Label",
        required: true
    }
}, { timestamps: true });

export const TodoLabel = mongoose.model("TodoLabel", todoLabelSchema);