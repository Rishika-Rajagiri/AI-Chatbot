const Groq = require("groq-sdk");

const client = new Groq({
    apiKey: process.env.GROQ_API_KEY
});


const generateResponse = async (messages, options = {}) => {

    const {
        systemPrompt = "You are a helpful AI assistant.",
        temperature = 0.2,
        maxTokens = 200,
        topP = 1
    } = options;

    try {

        const response = await client.chat.completions.create({

            model: "openai/gpt-oss-20b",

            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                ...messages.map((msg) => ({
                    role: msg.role,
                    content: msg.content
                }))
            ],

            temperature,
            max_tokens: maxTokens,
            top_p: topP

        });

        return response.choices[0].message.content;

    } catch (error) {

        console.error("Groq API Error:", error.message);

        throw error;
    }
};


module.exports = { generateResponse };
