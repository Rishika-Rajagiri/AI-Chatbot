const Groq = require("groq-sdk");

const client = new Groq({
    apiKey: process.env.GROQ_API_KEY
});
const generateResponse = async (messages) => {
  const response = await client.chat.completions.create({
    messages: messages.map((msg) => ({
    role: msg.role,
    content: msg.content
})),
    model: "openai/gpt-oss-20b"
});
const reply = response.choices[0].message.content;
return reply;
};

module.exports = { generateResponse };