"use client";

import { ThumbsUp, ThumbsDown, Hash, List, ChevronLeft } from "lucide-react";

interface AnalysisData {
  pros: string[];
  cons: string[];
  keywords: string[];
  summary: string;
}

interface AnalysisCardProps {
  data: AnalysisData;
  onShowDetails: () => void;
}

export default function AnalysisCard({ data, onShowDetails }: AnalysisCardProps) {
  return (
    <div className="bg-white rounded-[24px] shadow-lg overflow-hidden w-full max-w-sm border border-gray-100">
      <div className="p-6 bg-blue-600 text-white">
        <div className="flex items-center gap-2 mb-2">
          <List className="w-5 h-5 text-blue-200" />
          <h3 className="font-bold text-lg">AI 리뷰 분석 결과</h3>
        </div>
        <p className="text-sm text-blue-100 leading-snug">{data.summary}</p>
      </div>
      
      <div className="p-6 space-y-5">
        <section className="bg-green-50 p-4 rounded-2xl border border-green-100">
          <h4 className="text-xs font-bold text-green-700 flex items-center gap-1.5 mb-2 uppercase tracking-wider">
            <ThumbsUp className="w-4 h-4" />
            주요 장점 (PROS)
          </h4>
          <ul className="space-y-2">
            {data.pros.map((item, i) => (
              <li key={i} className="text-[13px] text-gray-700 flex items-start gap-2">
                <span className="text-green-500 font-bold">•</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-red-50 p-4 rounded-2xl border border-red-100">
          <h4 className="text-xs font-bold text-red-700 flex items-center gap-1.5 mb-2 uppercase tracking-wider">
            <ThumbsDown className="w-4 h-4" />
            주요 단점 (CONS)
          </h4>
          <ul className="space-y-2">
            {data.cons.map((item, i) => (
              <li key={i} className="text-[13px] text-gray-700 flex items-start gap-2">
                <span className="text-red-500 font-bold">•</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h4 className="text-[11px] font-bold text-gray-400 flex items-center gap-1.5 mb-3 uppercase tracking-widest">
            <Hash className="w-3.5 h-3.5" />
            핵심 키워드
          </h4>
          <div className="flex flex-wrap gap-2">
            {data.keywords.map((word, i) => (
              <span key={i} className="px-3 py-1.5 bg-gray-50 text-gray-600 border border-gray-100 rounded-full text-xs font-semibold">
                #{word}
              </span>
            ))}
          </div>
        </section>
      </div>

      <button 
        onClick={onShowDetails}
        className="w-full p-5 bg-gray-900 text-white text-sm font-bold hover:bg-black transition-all flex items-center justify-center gap-2"
      >
        리뷰 상세 내역 확인하기
        <ChevronLeft className="w-4 h-4 rotate-180" />
      </button>
    </div>
  );
}
