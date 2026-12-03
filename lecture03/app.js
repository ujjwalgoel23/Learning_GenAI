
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
            model: "gemini-3.5-flash",
            config:{
                systemInstruction: `my name is ujjwal goel`
            //aab ye context model me chla jyega or hm agar starting me he puchnge ki"what is my name ? toh ujjwal bta dega because isko hmne phle he context de deya predefined 
              },
            input: "Explain how AI works in a few words"
        });

        console.log(interaction.output_text);

    } catch (error) {
        console.error("Error:", error.message);
    }
}

main();
