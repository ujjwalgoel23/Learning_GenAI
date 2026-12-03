
import { GoogleGenAI } from "@google/genai";
require('dotenv').config();


const ai = new GoogleGenAI({
    apiKey : process.env.API_KEY,
    httpOptions: {
        retryOptions: {
            attempts: 1
        }
    }
});


async function main() {
    try {
        const interaction = await ai.interactions.create({
            model: "gemini-4-hydrogen",
            input: "Explain how science works in a few words"
        });

        console.log(interaction.output_text);

    } catch (error) {
        console.error("Error:", error.message);
    }
}

main();
