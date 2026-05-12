"use client";

import { Plus, SendHorizontal } from "lucide-react";
import { useState } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input);
      setInput("");
    }
  };

  return (
    <div className="p-4 bg-white sticky bottom-0 z-20">
      <form onSubmit={handleSubmit} className="flex items-center gap-3 max-w-4xl mx-auto">
        <button
          type="button"
          className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
        >
          <Plus className="w-6 h-6 stroke-[2.5px]" />
        </button>
        <div className="flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={disabled}
            placeholder="리뷰 분석 요청을 입력하세요..."
            className="w-full px-5 py-3.5 bg-[#F2F4F7] border-none rounded-full text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all disabled:opacity-50"
          />
        </div>
        <button
          type="submit"
          disabled={!input.trim() || disabled}
          className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 transition-all flex-shrink-0"
        >
          <SendHorizontal className="w-5 h-5 fill-current" />
        </button>
      </form>
    </div>
  );
}
