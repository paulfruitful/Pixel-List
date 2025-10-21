import React, { useState, useEffect, useCallback } from 'react';
import { TodoItemType } from './types';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Header from './components/Header';

const App: React.FC = () => {
  const [todos, setTodos] = useState<TodoItemType[]>(() => {
    try {
      const savedTodos = localStorage.getItem('todos');
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch (error) {
      console.error("Could not parse todos from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddItem = (text: string): void => {
    const newItem: TodoItemType = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      imageUrl: null,
    };
    setTodos(prevTodos => [newItem, ...prevTodos]);
  };

  const handleToggleComplete = useCallback((id: string): void => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const handleDeleteItem = useCallback((id: string): void => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, []);

  const handleUpdateImage = useCallback((id: string, imageUrl: string): void => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, imageUrl } : todo
      )
    );
  }, []);

  return (
    <div className="min-h-screen bg-black text-yellow-300 p-4 sm:p-8 relative">
      <div className="absolute inset-0 w-full h-full scanline"></div>
      <div className="max-w-3xl mx-auto relative z-10">
        <Header />
        <main>
          <TodoForm onAddItem={handleAddItem} />
          <TodoList
            todos={todos}
            onToggleComplete={handleToggleComplete}
            onDeleteItem={handleDeleteItem}
            onUpdateImage={handleUpdateImage}
          />
        </main>
      </div>
    </div>
  );
};

export default App;