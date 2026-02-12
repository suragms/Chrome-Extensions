const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
    console.log("Checking API Key: " + process.env.GEMINI_API_KEY.slice(0, 5) + "...");

    // Try gemini-pro
    try {
        console.log("\nTesting 'gemini-pro'...");
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await model.generateContent("Hello");
        console.log("Success with gemini-pro!");
    } catch (e) {
        console.log("Error with gemini-pro:", e.message);
    }

    // Try gemini-1.5-flash
    try {
        console.log("\nTesting 'gemini-1.5-flash'...");
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Hello");
        console.log("Success with gemini-1.5-flash!");
    } catch (e) {
        console.log("Error with gemini-1.5-flash:", e.message);
    }
}

listModels();
