import "dotenv/config"
import { PDFParse } from "pdf-parse"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import fs from "fs"
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai"
import { Pinecone } from "@pinecone-database/pinecone";

// let dataBuffer = fs.readFileSync("./story.pdf")

// const parser = new PDFParse({
//     data: dataBuffer
// })

// const data = await parser.getText()

// const splitter = new RecursiveCharacterTextSplitter({
//     chunkSize: 500,
//     chunkOverlap: 0
// })

// const chunks = await splitter.splitText(data.text)

const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-001",
    outputDimensionality: 1024,
    apiKey: process.env.GOOGLE_API_KEY
})

// const docs = await Promise.all(chunks.map(async (chunk) => {
//     const embedding = await embeddings.embedQuery(chunk)
//     return {
//         text: chunk,
//         embedding
//     }
// }))


const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY
})
const index = pc.index("backendrag-vectors");

// const result = await index.upsert({
//     records: docs.map((doc, i) => ({
//         id: `doc-${i}`,
//         values: doc.embedding,
//         metadata: {
//             text: doc.text
//         }
//     }))
// })

// console.log("Successfully uploaded!");
// console.log(result);


const queryEmbedding = await embeddings.embedQuery("how was the internship experience?");



console.log(queryEmbedding)

const result = await index.query({
    vector: queryEmbedding,
    topK: 2,
    includeMetadata: true
})


console.log(JSON.stringify(result))