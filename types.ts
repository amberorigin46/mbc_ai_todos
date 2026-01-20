
export interface Todo {
  id: string;
  created_at: string;
  title: string;
  description: string | null;
  is_completed: boolean;
  priority: 'low' | 'medium' | 'high';
  due_date: string | null;
  category: string;
}

export interface AISuggestion {
  subtasks: string[];
  reasoning: string;
  estimatedTime: string;
}

export type Priority = 'low' | 'medium' | 'high';
