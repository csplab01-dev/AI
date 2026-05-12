import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeEmbeddings } from '@langchain/pinecone';

const pineconeApiKey = process.env.PINECONE_API_KEY!;

export const pinecone = new Pinecone({
  apiKey: pineconeApiKey,
});

export const embeddings = new PineconeEmbeddings({
  apiKey: pineconeApiKey,
  model: 'llama-text-embed-v2', // As requested
});

export const indexName = 'review-chatbot';
