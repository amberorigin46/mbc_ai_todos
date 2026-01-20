
import React, { useState, useEffect } from 'react';
import { Todo } from '../types';
import { Sparkles, ArrowRight, BrainCircuit, RefreshCcw } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface AISuggestionsProps {
  todos: Todo[];
}

const AISuggestions: React.FC<AISuggestionsProps> = ({ todos }) => {
  const [suggestion, setSuggestion] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const getSmartTip = async () => {
    if (todos.length === 0) {
      setSuggestion("할 일을 추가하고 AI의 생산성 조언을 받아보세요!");
      return;
    }

    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const activeTasks = todos.filter(t => !t.is_completed).map(t => t.title).join(', ');
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `이 할 일 목록을 바탕으로: [${activeTasks}], 내가 무엇에 집중해야 할지 또는 오늘 하루를 어떻게 조직할지에 대해 짧고 강렬한 조언 한 문장을 해줘. 최대 15단어 내외, 한국어로 답변해줘.`,
      });
      
      setSuggestion(response.text || "계속해서 나아가세요!");
    } catch (e) {
      setSuggestion("가장 우선순위가 높은 일에 집중하세요.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSmartTip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todos.length === 0]);

  return (
    <div className="bg-indigo-900 text-white rounded-2xl p-6 shadow-xl shadow-indigo-200 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <BrainCircuit size={80} />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-widest flex items-center gap-2">
            <Sparkles size={16} />
            Gemini 생산성 인사이트
          </h3>
          <button 
            onClick={getSmartTip}
            disabled={loading}
            className="text-indigo-300 hover:text-white transition-colors"
          >
            <RefreshCcw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
        
        {loading ? (
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-indigo-800 rounded w-full"></div>
            <div className="h-4 bg-indigo-800 rounded w-2/3"></div>
          </div>
        ) : (
          <p className="text-lg font-medium leading-relaxed">
            "{suggestion}"
          </p>
        )}
        
        <div className="mt-6 flex items-center gap-2 text-xs text-indigo-300 font-semibold group cursor-pointer hover:text-white transition-colors">
          <span>생산성 기법 알아보기</span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};

export default AISuggestions;
