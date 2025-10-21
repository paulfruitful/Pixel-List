import React, { useState } from 'react';

interface TodoFormProps {
  onAddItem: (text: string) => void;
}

const TodoForm: React.FC<TodoFormProps> = ({ onAddItem }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.trim()) {
      onAddItem(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-8 border-2 border-sky-400 bg-black p-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="> ENTER NEW TASK..."
        className="flex-grow bg-black border-none px-4 py-3 text-yellow-300 placeholder-yellow-600 focus:outline-none focus:ring-2 focus:ring-pink-500"
      />
      <button
        type="submit"
        className="bg-sky-500 text-black font-bold py-3 px-6 hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-600"
        disabled={!text.trim()}
      >
        ADD_
      </button>
    </form>
  );
};

export default TodoForm;