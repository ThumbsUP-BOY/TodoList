import { useState } from 'react';

interface TodoHeaderProps {
  onAdd: (text: string) => void;
}

export function TodoHeader({ onAdd }: TodoHeaderProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText('');
  };

  return (
    <form className="todo-header" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="할 일을 입력하세요..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="새 할 일 입력"
      />
      <button type="submit" className="todo-add-btn" aria-label="할 일 추가">
        추가
      </button>
    </form>
  );
}
