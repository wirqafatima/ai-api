import 'dotenv/config';
import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = process.env.PORT || 5000;

const ai = new GoogleGenAI({ GEMINI_API_KEY: process.env.GEMINI_API_KEY });

const main = async () => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-4-hydrogen",
            contents: "Explain how AI works in a few words",
        });

        console.log(response.text);
    } catch (error) {
        console.log(error);
    }
};

await main();

app.listen(PORT, () => {
    console.log("Server is running at port", PORT);
});