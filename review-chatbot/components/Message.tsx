"use client";

import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface MessageProps {
  role: "user" | "assistant";
  content: string | React.ReactNode;
  timestamp?: string;
}

export function Message({ role, content, timestamp }: MessageProps) {
  const isAssistant = role === "assistant";

  return (
    <div className={cn("flex w-full gap-3", isAssistant ? "justify-start" : "justify-end flex-row-reverse")}>
      <div className={cn(
        "flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center",
        isAssistant ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-400"
      )}>
        {isAssistant ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
      </div>
      <div className={cn("flex flex-col max-w-[80%]", isAssistant ? "items-start" : "items-end")}>
        <div className={cn(
          "px-4 py-3 rounded-[20px] text-[15px] leading-relaxed shadow-sm",
          isAssistant 
            ? "bg-[#F2F4F7] text-gray-900 rounded-tl-none" 
            : "bg-blue-600 text-white rounded-tr-none"
        )}>
          {content}
        </div>
        {timestamp && <span className="text-[10px] text-gray-400 mt-1 px-1">{timestamp}</span>}
      </div>
    </div>
  );
}

export function LoadingMessage() {
  return (
    <div className="flex w-full mb-6 gap-3 justify-start">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
        <Bot className="w-5 h-5 animate-pulse" />
      </div>
      <div className="flex flex-col items-start">
        <div className="px-4 py-3 rounded-2xl bg-white border border-gray-100 text-gray-800 rounded-tl-none flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></span>
          </div>
          <span className="text-sm font-medium text-blue-600 animate-pulse">리뷰를 분석하고 있습니다...</span>
        </div>
      </div>
    </div>
  );
}
