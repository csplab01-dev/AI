import { NextRequest, NextResponse } from 'next/server';
import { PineconeStore } from '@langchain/pinecone';
import { pinecone, embeddings, indexName } from '@/lib/pinecone';
import { supabase } from '@/lib/supabase';
import { model } from '@/lib/gemini';
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

export async function POST(req: NextRequest) {
  try {
    const { query, sessionId = 'default-session' } = await req.json();

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    // 1. Save user message to Supabase
    await supabase.from('messages').insert({
      session_id: sessionId,
      role: 'user',
      content: query
    });

    // 2. Perform similarity search in Pinecone
    const pineconeIndex = pinecone.Index(indexName);
    const vectorStore = await PineconeStore.fromExistingIndex(embeddings, {
      pineconeIndex,
    });

    const results = await vectorStore.similaritySearch(query, 5);

    // 3. Format context for Gemini
    const context = results.map(r => 
      `[평점: ${r.metadata.rating}] ${r.pageContent}`
    ).join('\n\n');

    // 4. Define prompt for Gemini
    const prompt = PromptTemplate.fromTemplate(`
당신은 쇼핑몰 리뷰 분석 전문가입니다. 제공된 리뷰 컨텍스트를 바탕으로 사용자의 질문에 답변하고 리뷰를 분석하세요.
반드시 아래의 JSON 형식으로만 응답하세요. 다른 설명은 생략하세요.

{{
  "summary": "리뷰를 종합한 답변 요약 (한 문장)",
  "pros": ["리뷰에서 언급된 주요 장점 2-3개"],
  "cons": ["리뷰에서 언급된 주요 단점 1-2개"],
  "keywords": ["핵심 키워드 3-4개"]
}}

컨텍스트:
{context}

질문: {query}
`);

    const chain = prompt.pipe(model).pipe(new StringOutputParser());
    
    const aiResponse = await chain.invoke({
      context: context,
      query: query,
    });

    // Parse JSON from AI response (handle potential markdown formatting)
    let parsedResponse;
    try {
        const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
        parsedResponse = JSON.parse(jsonMatch ? jsonMatch[0] : aiResponse);
    } catch (e) {
        parsedResponse = {
            summary: "리뷰 분석 중 오류가 발생했습니다.",
            pros: [],
            cons: [],
            keywords: []
        };
    }

    // 5. Save assistant message to Supabase
    await supabase.from('messages').insert({
      session_id: sessionId,
      role: 'assistant',
      content: JSON.stringify(parsedResponse)
    });

    return NextResponse.json({ 
        analysis: parsedResponse,
        results: results.map(r => ({
            id: r.metadata.id,
            author: r.metadata.author,
            rating: parseInt(r.metadata.rating),
            date: r.metadata.date,
            content: r.pageContent
        })) 
    });
  } catch (error: any) {
    console.error('Search error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
