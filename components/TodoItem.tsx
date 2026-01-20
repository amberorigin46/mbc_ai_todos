
import React, { useState } from 'react';
import { Todo, AISuggestion } from '../types';
import { Trash2, Check, Clock, BrainCircuit, Loader2, ChevronRight, CheckCircle2 } from 'lucide-react';
import { getTaskBreakdown } from '../services/geminiService';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, is_completed: boolean) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  const [aiLoading, setAiLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<AISuggestion | null>(null);
  const [showAI, setShowAI] = useState(false);

  const handleAIHelp = async () => {
    if (suggestion) {
      setShowAI(!showAI);
      return;
    }
    
    setAiLoading(true);
    const result = await getTaskBreakdown(todo.title);
    if (result) {
      setSuggestion(result);
      setShowAI(true);
    }
    setAiLoading(false);
  };

  const priorityConfig = {
    high: { color: 'text-red-600 bg-red-50 border-red-100', label: '높음' },
    medium: { color: 'text-amber-600 bg-amber-50 border-amber-100', label: '보통' },
    low: { color: 'text-emerald-600 bg-emerald-50 border-emerald-100', label: '낮음' },
  };

  return (
    <div className={`group bg-white rounded-xl border transition-all duration-200 ${todo.is_completed ? 'border-slate-100 opacity-75' : 'border-slate-200 shadow-sm hover:shadow-md'}`}>
      <div className="p-4 flex items-center gap-4">
        <button
          onClick={() => onToggle(todo.id, todo.is_completed)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            todo.is_completed 
              ? 'bg-indigo-600 border-indigo-600 text-white' 
              : 'bg-white border-slate-300 hover:border-indigo-500'
          }`}
        >
          {todo.is_completed && <Check size={14} strokeWidth={3} />}
        </button>

        <div className="flex-1 min-w-0">
          <h3 className={`font-medium transition-all truncate ${todo.is_completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
            {todo.title}
          </h3>
          <div className="flex items-center gap-3 mt-1">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${priorityConfig[todo.priority].color}`}>
              {priorityConfig[todo.priority].label}
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Clock size={12} />
              {new Date(todo.created_at).toLocaleDateString('ko-KR')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleAIHelp}
            disabled={aiLoading}
            title="AI 분석 받기"
            className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            {aiLoading ? <Loader2 size={18} className="animate-spin" /> : <BrainCircuit size={18} />}
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {showAI && suggestion && (
        <div className="px-4 pb-4 mt-2 border-t border-slate-50 pt-3">
          <div className="bg-indigo-50/50 rounded-lg p-3 border border-indigo-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-indigo-600 flex items-center gap-1 uppercase tracking-wider">
                <BrainCircuit size={12} /> AI 실행 전략
              </span>
              <span className="text-[10px] text-indigo-400 bg-white px-2 py-0.5 rounded border border-indigo-50">
                예상 시간: {suggestion.estimatedTime}
              </span>
            </div>
            <ul className="space-y-2 mb-3">
              {suggestion.subtasks.map((task, idx) => (
                <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-300 mt-1.5 shrink-0" />
                  {task}
                </li>
              ))}
            </ul>
            <div className="bg-white/80 p-2 rounded border border-indigo-100/50">
              <p className="text-xs text-slate-500 italic">
                💡 {suggestion.reasoning}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
