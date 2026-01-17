# ⚠️ OpenAI API Quota Issue - Solutions

## 🔴 Problem
Your OpenAI API key has **exceeded its quota** (no credits left).

**Error Message:**
```
429 You exceeded your current quota, please check your plan and billing details.
```

---

## ✅ Solutions

### **Option 1: Add Credits to Your OpenAI Account** (Recommended)

1. Go to: https://platform.openai.com/account/billing
2. Add a payment method
3. Buy credits (minimum $5)
4. Wait a few minutes for activation
5. Restart your backend server

---

### **Option 2: Get a New API Key**

1. Go to: https://platform.openai.com/api-keys
2. Create a new API key
3. Update `.env` file:
   ```
   OPENAI_API_KEY=your-new-key-here
   ```
4. Restart backend server

---

### **Option 3: Use Mock Server (For Testing Only)**

If you just want to test that your backend/frontend is working:

**Start Mock Server:**
```bash
cd ai-chat-backend
node index-mock.js
```

This will run on port 3001 and give fake responses (no OpenAI needed).

**Update test-chat.html:**
Change line 141:
```javascript
const API_URL = 'http://192.168.0.109:3001';  // Changed from 3000 to 3001
```

---

## 🚀 How to Restart Backend Server

If you made changes to `.env` or code:

1. **Stop the current server** (Ctrl+C in terminal)
2. **Start again:**
   ```bash
   cd ai-chat-backend
   node index.js
   ```

---

## 📝 Current Status

- ✅ Backend code is working correctly
- ✅ Frontend is working correctly  
- ✅ API connection is working
- ❌ OpenAI API key has no credits

**You just need to add credits or use mock mode for testing!**

---

## 🧪 Test Your Setup

### Test with Mock Server:
```bash
# Terminal 1: Start mock server
cd ai-chat-backend
node index-mock.js

# Terminal 2: Test it
curl -Method POST -Uri "http://localhost:3001/api/chat" -Headers @{"Content-Type"="application/json"} -Body '{"message":"hello"}'
```

### Test with Real OpenAI (after adding credits):
```bash
# Terminal 1: Start real server
cd ai-chat-backend
node index.js

# Terminal 2: Test it
curl -Method POST -Uri "http://localhost:3000/api/chat" -Headers @{"Content-Type"="application/json"} -Body '{"message":"hello"}'
```

---

## 📱 For React Native App

Update the API URL in `src/ChatScreen.js` (line 21-23):

**For Mock Server:**
```javascript
const API_URL = Platform.OS === 'android' 
  ? 'http://192.168.0.109:3001'  // Changed to 3001
  : 'http://localhost:3001';
```

**For Real Server (with OpenAI credits):**
```javascript
const API_URL = Platform.OS === 'android' 
  ? 'http://192.168.0.109:3000'  // Port 3000
  : 'http://localhost:3000';
```
