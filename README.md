# AI Chat Application

An AI-powered chat application built using Node.js, Express.js, MongoDB, and Google's Gemini API. The application allows users to interact with an AI assistant, maintain conversation context, and select different Gemini models.

## Features

- AI-powered conversations using Google Gemini.
- Custom system prompt to define the AI assistant's behavior.
- Conversation memory using MongoDB.
- Gemini model selection.
- Simple and responsive user interface.
- Persistent chat history.

## Technologies Used

- **Backend:** Node.js, Express.js
- **Frontend:** HTML, CSS, EJS
- **Database:** MongoDB Atlas
- **AI Integration:** Google Gemini API, Vercel AI SDK
- **Deployment:** Vercel
- **Version Control:** Git and GitHub

## Environment Variables

Create a `.env` file in the root directory and configure the following variables:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
MONGO_URI=your_mongodb_connection_string
```

Never share or upload your actual API keys or database credentials.

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/UmarFarooqAI/chat-app
```

2. Navigate to the project directory:

```bash
cd chat-app
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure the required environment variables.

5. Start the development server:

```bash
npm run dev
```

6. Open the application in your browser at:

```text
http://localhost:3000
```

## Live Demo

Deployment link will be added after deploying the application to Vercel.