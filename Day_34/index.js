import "dotenv/config";
import { ChatGoogle } from "@langchain/google";
import { HumanMessage } from "@langchain/core/messages";
import readline from "readline";
import { createInterface } from "node:readline/promises";


const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const model = new ChatGoogle("gemini-3.5-flash-lite", {
  apiKey: process.env.GEMINI_API_KEY,
});

const message = []

while (true) {

    const userInput = await rl.question("You: ");
  
  if (!userInput) {
    console.log("Bot: Please type a message.\n");
    continue;
  }

  message.push(new HumanMessage(userInput))

  // Chat models expect an array of message objects, not a raw string.
  const response = await model.invoke([new HumanMessage(userInput)]);

  message.push(response)

  console.log("Bot:", response.text, "\n");
}

