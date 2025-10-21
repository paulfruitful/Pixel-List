import React, { useState, useEffect } from 'react';
import { TodoItemType } from '../types';
import { generateImage } from '../services/geminiService';
import Spinner from './Spinner';

interface TodoItemProps {
  todo: TodoItemType;
  onToggleComplete: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onUpdateImage: (id: string, imageUrl: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggleComplete, onDeleteItem, onUpdateImage }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateImage = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const imageUrl = await generateImage(todo.text);
      onUpdateImage(todo.id, imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    // Automatically generate the image if it doesn't exist when the component mounts.
    if (todo.imageUrl === null) {
      handleGenerateImage();
    }
    // This effect should only run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderImageContent = () => {
    if (isGenerating) {
      return <Spinner />;
    }

    if (todo.imageUrl) {
      return <img src={todo.imageUrl} alt={todo.text} className="w-full h-full object-cover" style={{ imageRendering: 'pixelated' }} />;
    }
    
    // This state is reached if not generating and no image URL, which implies an error occurred.
    return (
      <div className="text-center p-4">
        {error && <p className="text-pink-500 text-sm mb-3">{error}</p>}
        <button
          onClick={handleGenerateImage}
          className="bg-pink-500 text-black font-bold py-2 px-5 hover:bg-pink-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition-all duration-300 text-lg"
          aria-label={`Retry generating image for "${todo.text}"`}
        >
          [ RETRY ]
        </button>
      </div>
    );
  };

  return (
    <div className={`border-2 bg-black transition-all duration-300 ${todo.completed ? 'border-gray-700' : 'border-sky-400'}`}>
      <div className={`relative aspect-square bg-black flex items-center justify-center border-b-2 ${todo.completed ? 'border-gray-700' : 'border-sky-400'}`}>
        {renderImageContent()}
      </div>
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
           <label htmlFor={`todo-${todo.id}`} className="flex items-center cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                id={`todo-${todo.id}`}
                checked={todo.completed}
                onChange={() => onToggleComplete(todo.id)}
                className="sr-only"
                aria-label={`Mark "${todo.text}" as complete`}
              />
              <div className="w-6 h-6 border-2 border-sky-400 flex items-center justify-center">
                {todo.completed && (
                  <div className="w-4 h-4 bg-yellow-300"></div>
                )}
              </div>
            </div>
            <span className={`ml-4 text-xl ${todo.completed ? 'line-through text-gray-500' : 'text-yellow-300'}`}>
              {todo.text}
            </span>
          </label>
        </div>
        <button
          onClick={() => onDeleteItem(todo.id)}
          className="text-gray-500 hover:text-pink-500 transition-colors"
          aria-label={`Delete item "${todo.text}"`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TodoItem;