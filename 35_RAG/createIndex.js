
import "dotenv/config";
import { Pinecone } from "@pinecone-database/pinecone";

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY
});

await pc.indexes.create({
    name: "backendrag-vectors",

    schema: {
        fields: {
            _values: {
                type: "dense_vector",
                dimension: 1024,
                metric: "cosine"
            }
        }
    },

    deployment: {
        deploymentType: "managed",
        cloud: "aws",
        region: "us-east-1"
    },

    waitUntilReady: true
});

console.log("Vector index created successfully!");