
import React from 'react';
import { Todo } from '../types';
import { BarChart3, TrendingUp, CheckCircle2 } from 'lucide-react';

interface StatsProps {
  todos: Todo[];
}

const Stats: React.FC<StatsProps> = ({ todos }) => {
  const total = todos.length;
  const completed = todos.filter(t => t.is_completed).length;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);
  
  const highPriorityCount = todos.filter(t => t.priority === 'high' && !t.is_completed).length;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6 flex items-center gap-2">
        <BarChart3 size={16} className="text-indigo-500" />
        활동 현황
      </h3>
      
      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-medium text-slate-600">완료율</span>
            <span className="text-2xl font-bold text-slate-800">{completionRate}%</span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 rounded-full transition-all duration-1000"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-500 mb-1">중요 작업</p>
            <p className="text-xl font-bold text-red-600">{highPriorityCount}</p>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-500 mb-1">오늘 완료</p>
            <p className="text-xl font-bold text-emerald-600">{completed}</p>
          </div>
        </div>

        {total > 0 && completionRate === 100 && (
          <div className="flex items-center gap-3 bg-emerald-50 p-3 rounded-xl text-emerald-700 border border-emerald-100">
            <CheckCircle2 size={20} className="shrink-0" />
            <p className="text-sm font-medium leading-tight">대단해요! 모든 할 일을 마쳤습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stats;
