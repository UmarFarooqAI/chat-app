import "dotenv/config";

import express from "express";

import mongoose from "mongoose";

import { generateText } from "ai";

import { google } from "@ai-sdk/google";


const app = express();


// System Prompt

const systemPrompt = `
You are a friendly and helpful programming tutor.

Your job is to help university students understand
computer science and programming concepts.

Follow these instructions:

1. Explain concepts in simple English.
2. Provide practical examples whenever possible.
3. Break complicated topics into smaller steps.
4. Use proper formatting and headings.
5. If the user asks for code, provide clean and
   understandable code with explanations.
6. Be friendly, patient, and educational.
`;


// Configurations

app.set("view engine", "ejs");

app.use(express.static("public"));

app.use(express.urlencoded({
    extended: true
}));


// Chat Schema

const chatSchema = new mongoose.Schema({

    user_prompt: {
        type: String,
        required: true,
        trim: true
    },

    ai_response: {
        type: String,
        default: "",
        trim: true
    }

}, { timestamps: true });


// Chat Model

const Chat = mongoose.model("chat", chatSchema);


// Available Models

const availableModels = {

    "gemini-3.5-flash-lite": "Gemini 3.5 Flash Lite",

    "gemini-3.8-flash": "Gemini 3.8 Flash"

};

const defaultModel = "gemini-3.5-flash-lite";


// GET Route

app.get("/", async (req, res) => {

    try {

        const chats = await Chat.find().sort({ createdAt: 1 });

        const selectedModel = availableModels[req.query.model]
            ? req.query.model
            : defaultModel;

        res.render("home", {
            chats,
            selectedModel
        });

    } catch (error) {

        console.error("Error retrieving chats:", error);

        res.status(500).send("Unable to load chats.");

    }

});


// POST Route

app.post("/new", async (req, res) => {

    try {

        const prompt = req.body.prompt?.trim();

        if (!prompt) {
            return res.redirect("/");
        }


        // Get selected model

        const selectedModel = availableModels[req.body.model]
            ? req.body.model
            : defaultModel;


        // Retrieve previous conversations

        const previousChats = await Chat.find({
            ai_response: { $ne: "" }
        })
        .sort({ createdAt: -1 })
        .limit(20);


        // Restore chronological order

        previousChats.reverse();


        // Convert chats into messages

        const messages = previousChats.flatMap(chat => [

            {
                role: "user",
                content: chat.user_prompt
            },

            {
                role: "assistant",
                content: chat.ai_response
            }

        ]);


        // Add new user prompt

        messages.push({

            role: "user",

            content: prompt

        });


        // Generate AI response

        const { text } = await generateText({

            model: google(selectedModel),

            system: systemPrompt,

            messages: messages

        });


        // Save conversation

        await Chat.create({

            user_prompt: prompt,

            ai_response: text

        });


        // Redirect

        res.redirect("/?model=" + encodeURIComponent(selectedModel));


    } catch (error) {

        console.error("AI generation error:", error);

        res.status(500).send(
            "Something went wrong while generating the response."
        );

    }

});


// Database Connection

mongoose.connect(process.env.MONGO_URI)

    .then(() => {

        console.log("Connected to MongoDB.");

        app.listen(3000, () => {

            console.log("Server running at http://localhost:3000");

        });

    })

    .catch((error) => {

        console.error("MongoDB connection error:", error);

    });