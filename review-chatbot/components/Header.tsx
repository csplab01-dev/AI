"use client";

import { ChevronLeft, MoreVertical } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-white sticky top-0 z-30 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6 text-gray-900 stroke-[2.5px]" />
        </button>
        <h1 className="text-[17px] font-bold text-gray-900 tracking-tight">쇼핑 리뷰 분석 챗봇</h1>
      </div>
      <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
        <MoreVertical className="w-5 h-5 text-gray-400" />
      </button>
    </header>
  );
}
