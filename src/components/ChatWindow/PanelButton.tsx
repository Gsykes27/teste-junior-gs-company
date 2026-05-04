import React from 'react';

const COLORS: Record<string, string> = {
  yellow: 'bg-yellow-100 text-yellow-700',
  purple: 'bg-purple-100 text-purple-700',
  orange: 'bg-orange-100 text-orange-700',
};

interface PanelButtonProps {
  active: boolean;
  onClick: () => void;
  title: string;
  color: string;
  children: React.ReactNode;
}

export function PanelButton({ active, onClick, title, color, children }: PanelButtonProps) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`p-2 rounded-lg text-sm transition-colors ${active ? COLORS[color] : 'text-gray-400 hover:bg-gray-100'}`}
    >
      {children}
    </button>
  );
}
