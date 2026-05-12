import { NextRequest, NextResponse } from 'next/server';
import { Document } from '@langchain/core/documents';
import { PineconeStore } from '@langchain/pinecone';
import { pinecone, embeddings, indexName } from '@/lib/pinecone';
import { supabase } from '@/lib/supabase';
import { csvParse } from 'd3-dsv';
import path from 'path';
import fs from 'fs';

export async function POST(req: NextRequest) {
  try {
    const csvPath = path.join(process.cwd(), 'sample', 'review.csv');
    
    if (!fs.existsSync(csvPath)) {
      return NextResponse.json({ error: 'CSV file not found' }, { status: 404 });
    }

    // 1. Load and parse CSV manually using d3-dsv
    let csvContent = fs.readFileSync(csvPath, 'utf-8');
    // Remove BOM if present
    if (csvContent.startsWith('\uFEFF')) {
      csvContent = csvContent.slice(1);
    }
    const parsedData = csvParse(csvContent);
    
    if (parsedData.length > 0) {
      console.log('Parsed CSV keys:', Object.keys(parsedData[0]));
    }

    const docs = parsedData.map((row: any) => {
        return new Document({
            pageContent: row.content || '',
            metadata: {
                id: row.id,
                rating: row.rating,
                title: row.title,
                author: row.author,
                date: row.date,
                helpful_votes: row.helpful_votes,
                verified_puchase: row.verified_puchase,
            }
        });
    }).filter(doc => doc.metadata.rating && doc.pageContent);

    console.log(`Parsed ${docs.length} valid documents from CSV.`);

    // 2. Prepare metadata and upload to Pinecone in batches
    const pineconeIndex = pinecone.Index(indexName);
    
    // Clear Pinecone index to remove legacy anonymous data
    try {
      await pineconeIndex.deleteAll();
      console.log('Cleared Pinecone index.');
    } catch (e) {
      console.warn('Pinecone clear warning (might be empty):', e);
    }
    
    const batchSize = 50;
    for (let i = 0; i < docs.length; i += batchSize) {
      const batch = docs.slice(i, i + batchSize);
      // Pass explicit IDs to Pinecone to ensure we overwrite/sync correctly
      await PineconeStore.fromDocuments(batch, embeddings, {
        pineconeIndex,
        maxConcurrency: 5,
        // Using the ID from metadata as the vector ID
        ids: batch.map(d => d.metadata.id.toString())
      });
      console.log(`Indexed Pinecone batch ${Math.floor(i / batchSize) + 1} of ${Math.ceil(docs.length / batchSize)}`);
    }

    // 3. Sync to Supabase
    // Clear existing reviews first to ensure clean state as requested
    const { error: deleteError } = await supabase.from('reviews').delete().neq('id', 0);
    if (deleteError) console.warn('Supabase delete warning:', deleteError);

    const supabaseData = docs.map(doc => ({
        rating: parseInt(doc.metadata.rating) || 0,
        title: doc.metadata.title || '',
        content: doc.pageContent,
        author: doc.metadata.author || '익명',
        date: doc.metadata.date || new Date().toISOString().split('T')[0],
        helpful_votes: parseInt(doc.metadata.helpful_votes) || 0,
        verified_puchase: doc.metadata.verified_puchase === 'TRUE'
    }));

    // Batch insert to Supabase
    const sbBatchSize = 100;
    for (let i = 0; i < supabaseData.length; i += sbBatchSize) {
        const batch = supabaseData.slice(i, i + sbBatchSize);
        const { error: insertError } = await supabase.from('reviews').insert(batch);
        if (insertError) throw insertError;
    }

    return NextResponse.json({ message: 'Data indexed successfully', count: docs.length });
  } catch (error: any) {
    console.error('Indexing error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
