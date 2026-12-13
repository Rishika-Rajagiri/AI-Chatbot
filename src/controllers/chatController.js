const { generateResponse } = require("../services/aiService");
const Conversation = require("../models/Conversation");
const sendMessage = async (req, res) => {
    const message = req.body.message;
    const conversationId = req.body.conversationId;

    if (!message || !message.trim()) {
    return res.status(400).json({
        error: "Message cannot be empty"
    });
}

try {
    let conversation;

if (conversationId) {
    conversation = await Conversation.findById(conversationId);
} else {
    conversation = new Conversation({
        messages: []
    });
}

if (!conversation) {
    return res.status(404).json({
        error: "Conversation not found"
    });
}
conversation.messages.push({
    role: "user",
    content: message
});
    const reply = await generateResponse(conversation.messages);
    conversation.messages.push({
    role: "assistant",
    content: reply
});
await conversation.save();
    res.json({
    conversationId: conversation._id,
    reply: reply
});
} catch (error) {
    console.error("Grok API error:", error);

    res.status(500).json({
        error: "Failed to generate AI response"
    });
  }
}

const getConversationHistory = async (req, res) => {
    const { conversationId } = req.params;
    try {
    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
    return res.status(404).json({
        error: "Conversation not found"
    });
}
res.status(200).json({
    conversationId: conversation._id,
    messages: conversation.messages
});
}
catch (error) {
    console.error("History Error:", error.message);

    res.status(500).json({
        error: "Failed to fetch conversation history"
    });
}
};


module.exports = { sendMessage, getConversationHistory };