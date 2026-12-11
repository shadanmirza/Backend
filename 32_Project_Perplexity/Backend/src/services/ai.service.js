import { ChatGoogle } from "@langchain/google/node";

const model = new ChatGoogle({
  model: "gemini-4-hydrogen",
  apiKey: process.env.GOOGLE_API_KEY
});

export async function getAi(){
    const response = await model.invoke("what is the capital of France?");
    console.log(response);
}