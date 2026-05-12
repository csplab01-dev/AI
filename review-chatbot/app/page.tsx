"use client";

import { useState, useRef, useEffect } from "react";
import Header from "@/components/Header";
import ChatInput from "@/components/ChatInput";
import { Message, LoadingMessage } from "@/components/Message";
import AnalysisCard from "@/components/AnalysisCard";
import ReviewDetail from "@/components/ReviewDetail";
import { supabase } from "../lib/supabase";

type AppState = "initial" | "analyzing" | "result";

const DUMMY_ANALYSIS = {
  summary: "전체적으로 디자인과 성능에 대한 만족도가 매우 높으나, 배송 상태에 대한 일부 아쉬움이 있습니다.",
  pros: [
    "세련된 디자인과 컬러감이 우수함",
    "기능 작동이 빠르고 직관적임",
    "가성비가 뛰어나다는 평가가 많음"
  ],
  cons: [
    "일부 제품에서 마감 처리가 미흡함",
    "배송 시 박스 훼손 사례가 보고됨"
  ],
  keywords: ["가성비", "감성디자인", "빠른배송", "마감아쉬움"]
};

const DUMMY_REVIEWS = [
  { id: 1, author: "김*수", rating: 5, date: "2024.05.01", content: "디자인이 너무 예뻐요. 방 분위기가 확 살아나네요! 성능도 기대 이상입니다." },
  { id: 2, author: "이*혜", rating: 4, date: "2024.04.28", content: "배송은 빨랐는데 박스가 조금 찌그러져서 왔어요. 다행히 제품은 멀쩡합니다. 색상이 화면이랑 똑같아요." },
  { id: 3, author: "박*준", rating: 5, date: "2024.04.25", content: "이 가격에 이 정도 퀄리티라니 놀랍습니다. 친구들한테도 추천해주고 싶어요." },
  { id: 4, author: "최*민", rating: 3, date: "2024.04.20", content: "다 좋은데 끝부분 마감이 살짝 날카롭네요. 사용하는데 큰 지장은 없지만 예민하신 분들은 참고하세요." },
  { id: 5, author: "정*윤", rating: 5, date: "2024.04.15", content: "소음도 적고 작동도 잘 됩니다. 배송도 하루만에 왔어요. 만족합니다!" }
];

const SUGGESTIONS = [
  "최근 한 달간의 리뷰 요약해줘",
  "구매자들이 가장 만족하는 점이 뭐야?",
  "부정적인 리뷰들의 공통점이 있어?",
  "전체 평점 추이를 알려줘"
];

export default function Home() {
  const [state, setState] = useState<AppState>("initial");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: React.ReactNode }[]>([
    { 
      role: "assistant", 
      content: "안녕하세요! 분석하고 싶은 제품의 리뷰나 상품명을 알려주세요." 
    }
  ]);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [initialReviews, setInitialReviews] = useState<any[]>([]);
  const [isIndexing, setIsIndexing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Fetch initial reviews from Supabase
  useEffect(() => {
    const fetchInitialReviews = async () => {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);
      
      if (!error && data) {
        setInitialReviews(data);
      }
    };
    fetchInitialReviews();
  }, []);

  const handleIndexData = async () => {
    setIsIndexing(true);
    try {
      const res = await fetch("/api/index-data", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        alert(`인덱싱 성공: ${data.count}개의 데이터가 처리되었습니다.`);
      } else {
        alert(`인덱싱 실패: ${data.error}`);
      }
    } catch (error) {
      alert("인덱싱 중 오류가 발생했습니다.");
    } finally {
      setIsIndexing(false);
    }
  };

  const handleSend = async (text: string) => {
    setMessages(prev => [...prev, { role: "user", content: text }]);
    setState("analyzing");

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text }),
      });
      const data = await res.json();

      if (res.ok) {
        setSearchResults(data.results);
        setState("result");
        setMessages(prev => [
          ...prev,
          { 
            role: "assistant", 
            content: (
              <div className="space-y-4">
                <AnalysisCard 
                  data={data.analysis} 
                  onShowDetails={() => setIsDetailOpen(true)} 
                />
              </div>
            )
          }
        ]);
      } else {
        throw new Error(data.error);
      }
    } catch (error: any) {
      setMessages(prev => [...prev, { role: "assistant", content: `오류가 발생했습니다: ${error.message}` }]);
      setState("initial");
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, state]);

  return (
    <div className="flex flex-col h-screen bg-white max-w-2xl mx-auto border-x relative shadow-2xl">
      <Header />
      
      <main ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 pb-20">
        {/* Indexing Utility Button */}
        <div className="flex justify-end">
          <button
            onClick={handleIndexData}
            disabled={isIndexing}
            className="text-xs px-3 py-1 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            {isIndexing ? "인덱싱 중..." : "샘플 데이터 인덱싱"}
          </button>
        </div>

        <div className="space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className="flex flex-col gap-4">
              <Message role={msg.role} content={msg.content} />
              {i === 0 && state === "initial" && (
                <div className="flex flex-col gap-2 ml-11 max-w-[80%]">
                  {SUGGESTIONS.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(s)}
                      className="px-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm text-gray-700 text-left hover:bg-blue-50 hover:border-blue-200 transition-all shadow-sm flex items-center justify-between group"
                    >
                      {s}
                      <span className="text-gray-300 group-hover:text-blue-400">→</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {state === "analyzing" && <LoadingMessage />}
        </div>
      </main>

      <ChatInput onSend={handleSend} disabled={state === "analyzing" || isIndexing} />

      <ReviewDetail 
        isOpen={isDetailOpen} 
        onClose={() => setIsDetailOpen(false)} 
        reviews={searchResults.length > 0 ? searchResults : (initialReviews.length > 0 ? initialReviews : DUMMY_REVIEWS)} 
      />
    </div>
  );
}
