import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { supabase } from '@/lib/supabase';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: Request) {
  try {
    const { content } = await request.json();

    if (!content) {
      return NextResponse.json({ error: '내용이 필요합니다.' }, { status: 400 });
    }

    // 1. Gemini API를 사용하여 난이도 분석
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    const prompt = `
      다음 할 일의 난이도를 분석해서 "쉬움", "중간", "어려움" 중 하나만 답변해줘.
      다른 설명 없이 딱 한 단어만 대답해야 해.
      
      할 일: "${content}"
    `;

    const result = await model.generateContent(prompt);
    const difficulty = result.response.text().trim();

    // 혹시 모를 오답 대비 필터링
    const validDifficulties = ["쉬움", "중간", "어려움"];
    const finalDifficulty = validDifficulties.includes(difficulty) ? difficulty : "중간";

    // 2. Supabase에 저장
    const { data, error } = await supabase
      .from('todos')
      .insert([
        { content, difficulty: finalDifficulty, is_completed: false }
      ])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
