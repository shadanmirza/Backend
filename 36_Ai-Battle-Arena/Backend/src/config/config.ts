import { config } from "dotenv"
config()

type CONFIG = {
    readonly GOOGLE_API_KEY: string;
    readonly NVIDIA_API_KEY: string;
    readonly COHERE_API_KEY: string;
}

const app_config: CONFIG = {
    GOOGLE_API_KEY: process.env.GOOGLE_API_KEY || "", 
    NVIDIA_API_KEY: process.env.NVIDIA_API_KEY || "",
    COHERE_API_KEY: process.env.COHERE_API_KEY || ""
}

export default app_config