import React from 'react';
import { TodoItemType } from '../types';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: TodoItemType[];
  onToggleComplete: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onUpdateImage: (id: string, imageUrl: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggleComplete, onDeleteItem, onUpdateImage }) => {
  if (todos.length === 0) {
    return (
      <div className="text-left py-8 px-6 border-2 border-dashed border-sky-500">
        <h2 className="text-xl font-semibold text-yellow-300 blinking-cursor">SYSTEM IDLE</h2>
        <p className="text-lime-400 mt-2">// No tasks found. Add a task to begin rendering.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onDeleteItem={onDeleteItem}
          onUpdateImage={onUpdateImage}
        />
      ))}
    </div>
  );
};

export default TodoList;