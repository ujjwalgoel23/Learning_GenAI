import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";
// const ai= new GoogleGenAI({apiKey : process.env.API_KEY});

async function main(){
    const chat= ai.chats.create({
        model:"gemini-2.5-flash",
        history:[],// history automatically iske andr save ho jyegiii
        config:{
            systemInstruction: ` you are a coding tutor ,
            strict rules to follows:-
            -you will only answer  the question which is related to coding
            - dont answer the question which is not related to coding
            -reply rudely if user asked their question which is not related to coding..
            example- you dumb, only ask question related to coding
            `
        }
    })

    while(true){

        const question= readlineSync.question("Ask Me Anything");

        if(question=='exit') break;

        const response=await chat.sendMessage({
            message:question
        })
        
        console.log("Response : ",response.text);

    }
}

await main();