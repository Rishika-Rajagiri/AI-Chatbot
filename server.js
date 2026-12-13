const express = require("express");
const app = express();
require("dotenv").config();
const PORT = process.env.PORT || 5000;
const chatRoutes = require("./src/routes/chatRoutes");
const connectDB = require("./src/config/db");




app.use(express.json());
app.use("/chat", chatRoutes);


app.get("/", (req, res) => {
    res.send("AI Chatbot Backend is running!");
});

app.post("/chat", (req, res) => {
    const message = req.body.message;

    if (!message || !message.trim()) {
    return res.status(400).json({
        error: "Message cannot be empty"
    });
}

    res.json({
        reply: `You said: ${message}`
    });
});

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});