
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Priority } from '../types';

interface TodoInputProps {
  onAdd: (title: string, priority: Priority) => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), priority);
    setTitle('');
  };

  const priorityLabels = {
    low: '낮음',
    medium: '보통',
    high: '높음'
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="다음에 할 일은 무엇인가요?"
          className="w-full pl-5 pr-32 py-4 rounded-2xl border-2 border-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all text-slate-800 bg-slate-50/50 text-lg placeholder:text-slate-300"
        />
        <div className="absolute right-2 top-2 bottom-2">
          <button
            type="submit"
            disabled={!title.trim()}
            className="h-full bg-indigo-600 text-white px-6 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 disabled:grayscale transition-all shadow-lg shadow-indigo-100 flex items-center gap-2 group"
          >
            <Plus size={20} className="group-hover:scale-110 transition-transform" />
            <span>추가</span>
          </button>
        </div>
      </div>
      
      <div className="flex items-center gap-6 px-1">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">우선순위 설정</span>
        <div className="flex gap-2">
          {(['low', 'medium', 'high'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`px-4 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                priority === p
                  ? p === 'high' 
                    ? 'bg-red-500 border-red-500 text-white shadow-md shadow-red-100'
                    : p === 'medium'
                    ? 'bg-amber-500 border-amber-500 text-white shadow-md shadow-amber-100'
                    : 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-100'
                  : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
              }`}
            >
              {priorityLabels[p]}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
};

export default TodoInput;
