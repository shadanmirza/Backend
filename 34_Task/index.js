import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { ChatGoogle } from "@langchain/google";
import { HumanMessage } from "@langchain/core/messages";
import { TavilySearch } from "@langchain/tavily";
import { createAgent } from "langchain";

// Initialize Tavily
const tavilySearch = new TavilySearch({
  maxResults: 5,
  topic: "general",
  includeAnswer: true,
  includeRawContent: false,
  includeImages: false,
  searchDepth: "basic",
});

const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
})


const model = new ChatGoogle("gemini-3.8-flash", {
    apiKey: process.env.GOOGLE_API_KEY,
});

// Create AI Agent
const agent = createAgent({
  model,
  tools: [tavilySearch],
  systemPrompt: `
    You are a helpful research assistant.

    Use Tavily to search the internet
    for accurate and up-to-date information.

    Always provide sources when answering.
  `,
});

const messages = [];

while (true) {
    
    const userInput = await rl.question("You: ")

    if (!userInput) {
        console.log("Bot: Please type a message.\n");
        continue;
    }

    messages.push(new HumanMessage(userInput));

    const response = await agent.invoke({ messages });
    const lastMessage = response.messages.at(-1);

    messages.push(lastMessage);
    console.log("Bot:", lastMessage.text);
}
