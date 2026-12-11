import "dotenv/config";
import { ChatGoogle } from "@langchain/google";
import { HumanMessage } from "@langchain/core/messages";
import { sendEmail } from "./services/mail.service.js";
import { createInterface } from "node:readline/promises";
import * as z from "zod"
import { tool, createAgent } from "langchain"


const emailTool = tool(
  sendEmail,
  {
    name: "emailTool",
    description: "use this tool to send an email",
    schema: z.object({
      to: z.string().describe("the recipient's email address"),
      html: z.string().describe("the html content of the email"),
      subject: z.string().describe("the subject of the email")
    }) 
  }
)


const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const model = new ChatGoogle("gemini-3.5-flash-lite", {
  apiKey: process.env.GEMINI_API_KEY,
});

const agent = createAgent({
  model,
  tools: [ emailTool ]
})

const message = []

while (true) {

    const userInput = await rl.question("You: ");
  
  if (!userInput) {
    console.log("Bot: Please type a message.\n");
    continue;
  }

  message.push(new HumanMessage(userInput))

  // Chat models expect an array of message objects, not a raw string.
  const response = await agent.invoke({
    messages: message
  });

  message.push(response.messages[response.messages.length-1])

  console.log("Bot:", response.messages[response.messages.length-1].text);
  // console.log(response)
}