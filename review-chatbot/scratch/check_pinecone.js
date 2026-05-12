const { Pinecone } = require('@pinecone-database/pinecone');
const { PineconeEmbeddings } = require('@langchain/pinecone');
const { PineconeStore } = require('@langchain/pinecone');
require('dotenv').config();

async function test() {
    const pinecone = new Pinecone({
        apiKey: process.env.PINECONE_API_KEY,
    });
    const embeddings = new PineconeEmbeddings({
        apiKey: process.env.PINECONE_API_KEY,
        model: 'llama-text-embed-v2',
    });
    const indexName = 'review-chatbot';
    const pineconeIndex = pinecone.Index(indexName);
    
    const vectorStore = await PineconeStore.fromExistingIndex(embeddings, {
        pineconeIndex,
    });

    const results = await vectorStore.similaritySearch('디자인', 1);
    console.log('Search result metadata:', JSON.stringify(results[0].metadata, null, 2));
}

test();
