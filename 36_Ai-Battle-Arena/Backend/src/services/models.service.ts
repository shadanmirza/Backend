import { ChatGoogle } from "@langchain/google";
import { ChatOpenAI } from "@langchain/openai";
import { ChatCohere } from "@langchain/cohere"
import config from "../config/config.js";


export const geminiModel = new ChatGoogle({
    model: "gemini-flash-latest",
    apiKey: config.GOOGLE_API_KEY
})

export const nvidiaModel = new ChatOpenAI({
  model: "nvidia/nemotron-3.5-super-vl-120b-a12b",
  apiKey: config.NVIDIA_API_KEY,
  configuration: {
    baseURL: "https://integrate.api.nvidia.com/v1",
  },
});

export const cohereModel = new ChatCohere({
    model: "command-a-03-2025",
    apiKey: config.COHERE_API_KEY
})