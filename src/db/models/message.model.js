import mongoose from "mongoose";

export const messageSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
        minlength: 1
    },
    attachments: [String],
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "user"
    }
},
    {
        timestamps: true,
        strictQuery: true
    })

export const messageModel = mongoose.models.message || mongoose.model("message", messageSchema)