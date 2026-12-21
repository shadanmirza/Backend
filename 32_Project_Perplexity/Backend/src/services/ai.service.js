import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage, AIMessage, tool, createAgent } from "langchain"
import * as z from "zod";
import { searchInternet } from "./internet.service.js";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-4-hydrogen",
  apiKey: process.env.GOOGLE_API_KEY,
  thinking: "low",            // ← biggest speed win for simple Q&A
  temperature: 0.7,
  maxOutputTokens: 1024,   
});

const liteModel = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY
})

const searchInternetTool = tool(
  searchInternet,
  {
    name: "searchInternet",
    description: "Use this tool to get latest information from the internet.",
    schema: z.object({
      query: z.string().describe("The search query to look up on the internet.")
    })
  }
)

const agent = createAgent({
  model: model,
  tools: [ searchInternetTool ]
})


export async function generateResponse(messages){
    const response = await agent.invoke({
      messages: messages.map(msg => {
        if (msg.role == "user") {
          return new HumanMessage(msg.content)
        } else if (msg.role == "ai") {
          return new AIMessage(msg.content)
        }
      })
    });
    
    return response.messages[ response.messages.length - 1 ].text;
}

export async function generateChatTitle(message) {

  const response = await liteModel.invoke([
    new SystemMessage(`
        You are a helpful assistant that generates concise and descriptive titles for chat conversations.

        User will provide you with the first message of a chat conversation, and you will generate a title that captures the essence of the conversation in 2-4 words. The title should be clear, relevant, and engaging, giving users a quick understanding of the chat's topic. 
      `),
    new HumanMessage(`
        Generate a title for a chat conversation based on the following first message:
        ${message}
      `)
  ])

  return response.text
}