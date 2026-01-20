
import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from './lib/supabase';
import { Todo } from './types';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import Stats from './components/Stats';
import AISuggestions from './components/AISuggestions';
import { Layout, CheckCircle, List, Trash2, Loader2, Sparkles, BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching todos:', error);
    } else {
      setTodos(data || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (title: string, priority: Todo['priority']) => {
    const { data, error } = await supabase
      .from('todos')
      .insert([{ 
        title, 
        priority, 
        is_completed: false, 
        category: '일반' 
      }])
      .select();

    if (error) {
      console.error('Error adding todo:', error);
    } else if (data) {
      setTodos([data[0], ...todos]);
    }
  };

  const toggleTodo = async (id: string, is_completed: boolean) => {
    const { error } = await supabase
      .from('todos')
      .update({ is_completed: !is_completed })
      .eq('id', id);

    if (error) {
      console.error('Error updating todo:', error);
    } else {
      setTodos(todos.map(t => t.id === id ? { ...t, is_completed: !is_completed } : t));
    }
  };

  const deleteTodo = async (id: string) => {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting todo:', error);
    } else {
      setTodos(todos.filter(t => t.id !== id));
    }
  };

  const clearCompleted = async () => {
    const completedIds = todos.filter(t => t.is_completed).map(t => t.id);
    if (completedIds.length === 0) return;

    const { error } = await supabase
      .from('todos')
      .delete()
      .in('id', completedIds);

    if (error) {
      console.error('Error clearing completed todos:', error);
    } else {
      setTodos(todos.filter(t => !t.is_completed));
    }
  };

  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.is_completed;
    if (filter === 'completed') return t.is_completed;
    return true;
  });

  const filterLabels = {
    all: '전체',
    active: '진행 중',
    completed: '완료됨'
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-200">
              <CheckCircle size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">Gemini 할 일 관리</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Powered by Supabase</p>
            </div>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {(['all', 'active', 'completed'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-all ${
                  filter === f ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {filterLabels[f]}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Input Section */}
          <section className="bg-white p-1 rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-50 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-700 flex items-center gap-2">
                <Sparkles className="text-indigo-500" size={18} />
                새로운 할 일 만들기
              </h2>
            </div>
            <div className="p-6">
              <TodoInput onAdd={addTodo} />
            </div>
          </section>

          {/* List Section */}
          <section>
            <div className="flex items-center justify-between mb-6 px-1">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                나의 할 일 목록
                <span className="bg-indigo-100 text-indigo-600 text-[11px] px-2.5 py-0.5 rounded-full font-bold">
                  {filteredTodos.length}
                </span>
              </h2>
              {todos.some(t => t.is_completed) && (
                <button 
                  onClick={clearCompleted}
                  className="text-xs font-semibold text-red-500 hover:text-red-600 flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={14} />
                  완료 항목 삭제
                </button>
              )}
            </div>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 text-slate-400">
                <div className="relative">
                  <Loader2 className="animate-spin text-indigo-500" size={40} />
                  <div className="absolute inset-0 blur-xl bg-indigo-500/20 rounded-full animate-pulse"></div>
                </div>
                <p className="mt-4 font-medium text-slate-500">데이터를 동기화 중입니다...</p>
              </div>
            ) : (
              <TodoList 
                todos={filteredTodos} 
                onToggle={toggleTodo} 
                onDelete={deleteTodo} 
              />
            )}
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <Stats todos={todos} />
          <AISuggestions todos={todos} />
          
          <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-2xl border border-indigo-100">
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">도움말</h4>
            <p className="text-sm text-indigo-700 leading-relaxed">
              할 일 옆의 <BrainCircuit className="inline-block mx-0.5 text-indigo-500" size={14} /> 아이콘을 클릭하면 AI가 구체적인 실행 단계를 제안해 드립니다.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
