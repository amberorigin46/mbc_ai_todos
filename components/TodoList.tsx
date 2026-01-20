
import React from 'react';
import { Todo } from '../types';
import TodoItem from './TodoItem';
import { ClipboardList } from 'lucide-react';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string, is_completed: boolean) => void;
  onDelete: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
        <div className="bg-slate-50 p-4 rounded-full mb-4">
          <ClipboardList size={40} className="text-slate-300" />
        </div>
        <h3 className="text-slate-500 font-medium">할 일이 없습니다.</h3>
        <p className="text-sm text-slate-400 mt-1">필터를 변경하거나 새로운 할 일을 추가해 보세요.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          onToggle={onToggle} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
};

export default TodoList;
