"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface Todo {
  id: string;
  content: string;
  difficulty: string;
  is_completed: boolean;
  created_at: string;
}

export default function Home() {
  const [tasks, setTasks] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  // 1. 할 일 목록 가져오기
  const fetchTodos = async () => {
    setIsFetching(true);
    try {
      const response = await fetch('/api/todos');
      const data = await response.json();
      if (Array.isArray(data)) {
        setTasks(data);
      }
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // 2. 할 일 추가 (Gemini API 연동)
  const handleAddTask = async () => {
    if (!inputValue.trim() || isLoading) return;
    
    setIsLoading(true);
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: inputValue }),
      });
      
      const newTodo = await response.json();
      if (newTodo.id) {
        setTasks([newTodo, ...tasks]);
        setInputValue("");
      }
    } catch (error) {
      console.error('Add error:', error);
      alert('할 일을 추가하는 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  // 3. 완료 상태 토글
  const toggleComplete = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('todos')
        .update({ is_completed: !currentStatus })
        .eq('id', id);

      if (error) throw error;
      setTasks(tasks.map(t => t.id === id ? { ...t, is_completed: !currentStatus } : t));
    } catch (error) {
      console.error('Update error:', error);
    }
  };

  // 4. 할 일 삭제
  const handleDelete = async (id: string) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;
    try {
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setTasks(tasks.filter(t => t.id !== id));
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  // 5. 내용 수정
  const handleEdit = async (id: string, oldContent: string) => {
    const newContent = prompt('할 일을 수정하세요:', oldContent);
    if (!newContent || newContent === oldContent) return;

    try {
      const { error } = await supabase
        .from('todos')
        .update({ content: newContent })
        .eq('id', id);

      if (error) throw error;
      setTasks(tasks.map(t => t.id === id ? { ...t, content: newContent } : t));
    } catch (error) {
      console.error('Edit error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans text-[#333]">
      {/* 네비게이션 바 */}
      <nav className="flex justify-between items-center px-10 py-5 bg-white border-b border-gray-100">
        <h1 className="text-[#1D4ED8] text-xl font-bold tracking-tight">AI 할 일 목록</h1>
        <div className="flex gap-5 text-gray-400">
          <button className="hover:text-gray-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          </button>
          <button className="hover:text-gray-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          </button>
        </div>
      </nav>

      {/* 메인 콘텐츠 */}
      <main className="max-w-4xl mx-auto mt-12 px-6">
        {/* 할 일 입력 카드 */}
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-10">
          <div className="flex gap-4">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
              disabled={isLoading}
              placeholder={isLoading ? "AI가 난이도를 분석 중입니다..." : "새로운 할 일을 입력하세요..."} 
              className="flex-1 bg-[#F9FAFB] border border-gray-200 rounded-lg px-5 py-3 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all placeholder-gray-400 text-gray-700 disabled:opacity-50"
            />
            <button 
              onClick={handleAddTask}
              disabled={isLoading}
              className="bg-[#1D4ED8] text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  분석 중...
                </span>
              ) : (
                <><span className="text-xl">+</span> 할 일 추가</>
              )}
            </button>
          </div>
        </div>

        {/* 할 일 목록 */}
        <div className="space-y-4 pb-20">
          {isFetching ? (
            <div className="text-center py-20 text-gray-400">목록을 불러오는 중...</div>
          ) : tasks.map((task) => (
            <div 
              key={task.id}
              className={`bg-white rounded-xl border border-gray-200 p-5 flex items-center group transition-all hover:shadow-md`}
            >
              <div className="flex items-center gap-4 flex-1">
                <button 
                  onClick={() => toggleComplete(task.id, task.is_completed)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    task.is_completed 
                    ? 'bg-[#1D4ED8] border-[#1D4ED8]' 
                    : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {task.is_completed && (
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  )}
                </button>
                <span className={`text-lg font-medium transition-all flex-1 ${task.is_completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                  {task.content}
                </span>
              </div>
              
              {/* 난이도 태그 (중앙부 배치 느낌을 위해 중간에 위치) */}
              <div className="flex-1 flex justify-center">
                <DifficultyTag difficulty={task.difficulty} />
              </div>

              {/* 관리 버튼 (수정, 삭제) */}
              <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleEdit(task.id, task.content)}
                  className="text-gray-400 hover:text-blue-500 transition-colors"
                  title="수정"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                </button>
                <button 
                  onClick={() => handleDelete(task.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  title="삭제"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
              </div>
            </div>
          ))}
          
          {!isFetching && tasks.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              할 일이 없습니다. 새로운 할 일을 추가해보세요!
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function DifficultyTag({ difficulty }: { difficulty: string }) {
  const styles: Record<string, string> = {
    "어려움": "bg-[#FEE2E2] text-[#EF4444]",
    "중간": "bg-[#FFEDD5] text-[#F97316]",
    "쉬움": "bg-[#DBEAFE] text-[#3B82F6]"
  };

  return (
    <span className={`px-4 py-1 rounded-full text-sm font-bold tracking-tight ${styles[difficulty] || "bg-gray-100 text-gray-500"}`}>
      {difficulty}
    </span>
  );
}
