"use client";

import { useState } from "react";
import { 
  validateUrlFormat, 
} from "@/lib/url-shortener";
import { shortenUrlAction, getUrlInfoAction } from "./actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ExternalLink, Copy, Link as LinkIcon, Sparkles, TrendingUp, Clock } from "lucide-react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortKey, setShortKey] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [info, setInfo] = useState<any>(null);

  const handleShorten = async () => {
    if (!url) return;

    if (!validateUrlFormat(url)) {
      toast.error("유효하지 않은 URL 형식입니다.", {
        description: "http:// 또는 https://를 포함해주세요.",
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await shortenUrlAction(url);
      setShortKey(result.shortKey);
      const updatedInfo = await getUrlInfoAction(result.shortKey);
      setInfo(updatedInfo);
      toast.success("URL 단축 완료!");
    } catch (error) {
      toast.error("오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("클립보드에 복사되었습니다.");
  };

  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";

  const handleVisit = () => {
    if (!shortKey) return;
    window.open(`${baseUrl}/${shortKey}`, "_blank");
    // 조회수 업데이트를 위해 잠시 후 정보 다시 가져오기
    setTimeout(async () => {
      const updatedInfo = await getUrlInfoAction(shortKey);
      setInfo(updatedInfo);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-slate-900 to-black text-white p-6 md:p-12 flex flex-col items-center justify-center font-sans">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      
      <div className="w-full max-w-2xl z-10 space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium animate-pulse">
            <Sparkles className="w-3 h-3" />
            <span>Next Generation URL Shortener</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500">
            Link<span className="text-indigo-500">Snap</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-md mx-auto">
            긴 URL을 짧고 강력하게. TDD로 설계된 안전한 단축 서비스.
          </p>
        </div>

        <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 w-full"></div>
          <CardHeader>
            <CardTitle className="text-white">URL 단축하기</CardTitle>
            <CardDescription className="text-zinc-500">단축할 긴 URL을 아래에 입력하세요.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <Input 
                  placeholder="https://example.com/very-long-url..." 
                  className="bg-black/40 border-zinc-700 pl-10 h-12 text-white focus-visible:ring-indigo-500"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleShorten()}
                />
              </div>
              <Button 
                onClick={handleShorten}
                disabled={isLoading || !url}
                className="h-12 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all hover:scale-105 active:scale-95"
              >
                {isLoading ? "생성 중..." : "Shorten"}
              </Button>
            </div>

            {shortKey && info && (
              <div className="mt-8 p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-indigo-400 uppercase tracking-widest">Your shortened URL</p>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-mono font-bold text-white truncate max-w-[200px] md:max-w-md">
                        {baseUrl.replace(/^https?:\/\//, '')}/{shortKey}
                      </span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-zinc-500 hover:text-white"
                        onClick={() => copyToClipboard(`${baseUrl}/${shortKey}`)}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                      onClick={handleVisit}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      방문하기
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-zinc-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase">Total Clicks</p>
                      <p className="text-lg font-bold text-white">{info.accessCount}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase">Expires In</p>
                      <Badge variant="secondary" className="bg-amber-500/20 text-amber-500 border-none">
                        24h
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="bg-black/20 flex justify-between py-4">
            <p className="text-[10px] text-zinc-600">Built with Next.js & Shadcn UI • TDD Verified</p>
            <div className="flex gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] text-zinc-600">System Ready</span>
            </div>
          </CardFooter>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <h3 className="font-bold text-sm">Lightning Fast</h3>
            <p className="text-xs text-zinc-500">0.1초 미만의 빠른 단축 속도와 즉각적인 리다이렉트를 보장합니다.</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <h3 className="font-bold text-sm">Secure by Design</h3>
            <p className="text-xs text-zinc-500">TDD 방식으로 철저히 검증된 로직으로 데이터 무결성을 유지합니다.</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <h3 className="font-bold text-sm">Real-time Analytics</h3>
            <p className="text-xs text-zinc-500">접근 횟수를 실시간으로 추적하여 통계 정보를 제공합니다.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
