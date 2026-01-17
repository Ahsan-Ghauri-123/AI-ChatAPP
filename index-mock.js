const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'SmartTalk AI Backend Server (MOCK MODE - No OpenAI)',
        status: 'Running',
        endpoints: {
            health: 'GET /health',
            chat: 'POST /api/chat'
        }
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Mock server is running' });
});

// Mock responses for testing
const mockResponses = [
    "Hello! I'm a mock AI assistant. This is just for testing without using OpenAI credits.",
    "That's an interesting question! (This is a mock response)",
    "I understand what you're asking. Since this is mock mode, I can't give you a real AI response, but your backend is working correctly!",
    "Great question! In real mode with OpenAI credits, I would give you a detailed answer.",
    "Your message was received successfully! The backend is working fine. You just need OpenAI credits for real responses.",
];

// Chat endpoint (Mock mode)
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                error: 'Message is required'
            });
        }

        // Simulate AI thinking delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Get random mock response
        const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];

        res.json({
            success: true,
            response: `🤖 MOCK MODE: ${randomResponse}\n\n📝 Your message: "${message}"`
        });

    } catch (error) {
        console.error('Error:', error);

        res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 MOCK Server is running on http://localhost:${PORT}`);
    console.log(`📡 Health check: http://localhost:${PORT}/health`);
    console.log(`⚠️  This is MOCK mode - no OpenAI API calls will be made`);
});
