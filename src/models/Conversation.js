const mongoose = require("mongoose");
const conversationSchema = new mongoose.Schema({
  messages: [
    {
        role: {
            type: String,
            enum: ["user", "assistant"],
            required: true
        },
        content: {
            type: String,
            required: true
        }
    }
]

}, { timestamps: true });

const Conversation = mongoose.model("Conversation", conversationSchema);

module.exports = Conversation;