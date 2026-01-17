# SmartTalk AI Backend

Express.js backend server for SmartTalk AI chat application with OpenAI integration.

## Setup Instructions

### 1. Install Dependencies

```bash
cd ai-chat-backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `ai-chat-backend` directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3000
```

**To get your OpenAI API Key:**
1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste it in the `.env` file

### 3. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000`

### 4. Test the Server

You can test if the server is running by visiting:
- Health check: http://localhost:3000/health

Or test the chat endpoint using curl:

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, how are you?"}'
```

## API Endpoints

### POST `/api/chat`

Send a message to the AI assistant.

**Request Body:**
```json
{
  "message": "Your message here"
}
```

**Response:**
```json
{
  "success": true,
  "response": "AI response text"
}
```

### GET `/health`

Health check endpoint to verify server is running.

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## React Native Configuration

For React Native apps to connect to the backend:

- **Android Emulator**: Use `http://10.0.2.2:3000`
- **iOS Simulator**: Use `http://localhost:3000`
- **Physical Device**: Use `http://<your-computer-ip>:3000`

To find your computer's IP address:
- Windows: Run `ipconfig` in command prompt
- Mac/Linux: Run `ifconfig` in terminal

## Troubleshooting

1. **Port already in use**: Change the PORT in `.env` file
2. **OpenAI API errors**: Check if your API key is valid and has credits
3. **CORS errors**: Make sure CORS is enabled (already configured in the code)
4. **Connection refused**: Ensure the server is running and the URL is correct

