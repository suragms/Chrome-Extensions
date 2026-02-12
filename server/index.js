const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Gemini with v1 API (for Google AI Studio keys)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-pro",
    generationConfig: {
        apiVersion: "v1"
    }
});

// Rate limiting storage (in-memory, resets on server restart)
// For production, use Redis or a database
const requestCounts = new Map();
const DAILY_LIMIT = 10;

// Helper function to get user identifier (IP address)
function getUserId(req) {
    return req.ip || req.connection.remoteAddress || 'unknown';
}

// Helper function to reset counts at midnight
function getToday() {
    return new Date().toDateString();
}

// Rate limiting middleware
function rateLimitMiddleware(req, res, next) {
    const userId = getUserId(req);
    const today = getToday();
    const key = `${userId}-${today}`;

    const currentCount = requestCounts.get(key) || 0;

    if (currentCount >= DAILY_LIMIT) {
        return res.status(429).json({
            error: 'Daily limit reached',
            message: `You have reached your daily limit of ${DAILY_LIMIT} requests. Please try again tomorrow.`,
            limit: DAILY_LIMIT,
            remaining: 0
        });
    }

    requestCounts.set(key, currentCount + 1);

    // Clean up old entries (older than 2 days)
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 2);
    const yesterdayStr = yesterday.toDateString();

    for (const [k, v] of requestCounts.entries()) {
        if (!k.includes(today) && !k.includes(yesterdayStr)) {
            requestCounts.delete(k);
        }
    }

    // Add rate limit info to response headers
    res.setHeader('X-RateLimit-Limit', DAILY_LIMIT);
    res.setHeader('X-RateLimit-Remaining', DAILY_LIMIT - (currentCount + 1));
    res.setHeader('X-RateLimit-Reset', new Date(new Date().setHours(24, 0, 0, 0)).toISOString());

    next();
}

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.get('/', (req, res) => {
    res.send('AI Productivity Toolkit Backend is running!');
});

// --- AI Email Writer Endpoint ---
app.post('/api/email', rateLimitMiddleware, async (req, res) => {
    const { tone, prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
    }

    try {
        const fullPrompt = `Write a ${tone} email based on the following prompt: "${prompt}". 
        Keep it professional and concise. output only the email body and subject line.`;

        // Use Groq API
        const url = 'https://api.groq.com/openai/v1/chat/completions';

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [{
                    role: "user",
                    content: fullPrompt
                }]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(data));
        }

        const text = data.choices[0].message.content;
        res.json({ email: text });
    } catch (error) {
        console.error('Error generating email:', error);
        res.status(500).json({ error: 'Failed to generate email: ' + error.message });
    }
});

// --- LinkedIn Message Generator Endpoint ---
app.post('/api/linkedin', rateLimitMiddleware, async (req, res) => {
    const { url, context } = req.body;

    if (!context && !url) {
        return res.status(400).json({ error: 'URL or context is required' });
    }

    try {
        const fullPrompt = `Write a personalized LinkedIn connection request message. 
        Context: "${context}". 
        Profile URL (if any): "${url}". 
        Keep it under 300 characters (LinkedIn limit) if possible, or slightly longer if it's a direct message. 
        Tone: Professional yet warm.`;

        const apiUrl = 'https://api.groq.com/openai/v1/chat/completions';

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [{
                    role: "user",
                    content: fullPrompt
                }]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(data));
        }

        const text = data.choices[0].message.content;
        res.json({ message: text });
    } catch (error) {
        console.error('Error generating LinkedIn message:', error);
        res.status(500).json({ error: 'Failed to generate message: ' + error.message });
    }
});

// --- OCR Processing Endpoint (Optional/Placeholder) ---
app.post('/api/ocr', async (req, res) => {
    const { image } = req.body; // Expecting base64 or similar

    // In a real app, you'd allow the backend to do OCR if the extension couldn't (e.g. using Tesseract.js on server)
    // For now, we are doing it in the extension/background for simplicity, but here is an endpoint if we move logic.
    res.json({ text: "OCR processing endpoint ready." });
});


// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
