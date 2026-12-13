const express = require("express");
const router = express.Router();
const { sendMessage,getConversationHistory } = require("../controllers/chatController");


router.post("/", sendMessage);
router.get("/history/:conversationId", getConversationHistory);

module.exports = router;