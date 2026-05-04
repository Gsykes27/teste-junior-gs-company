'use client';

import { useState } from 'react';
import { Contact, Tag } from '@/types';

const TAG_COLOR_MAP: Record<string, { bg: string; text: string }> = {
  red: { bg: 'bg-red-100', text: 'text-red-700' },
  green: { bg: 'bg-green-100', text: 'text-green-700' },
  blue: { bg: 'bg-blue-100', text: 'text-blue-700' },
  yellow: { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-700' },
};

interface TagsPanelProps {
  tags: Tag[];
  contact: Contact;
  onApply: (tagNames: string[]) => void;
}

export function TagsPanel({ tags, contact, onApply }: TagsPanelProps) {
  const initialSelected = new Set(
    tags.filter((t) => contact.tags.includes(t.name)).map((t) => t.id)
  );
  const [selected, setSelected] = useState<Set<string>>(initialSelected);
  const [applied, setApplied] = useState(false);

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });

  const handleApply = () => {
    const tagNames = tags.filter((t) => selected.has(t.id)).map((t) => t.name);
    onApply(tagNames);
    setApplied(true);
    setTimeout(() => setApplied(false), 2000);
  };

  return (
    <div className="p-4 space-y-2">
      <p className="text-xs text-gray-500 mb-3">Selecione as etiquetas para este contato:</p>
      {tags.map((tag) => {
        const colors = TAG_COLOR_MAP[tag.color] ?? { bg: 'bg-gray-100', text: 'text-gray-600' };
        const isSelected = selected.has(tag.id);
        return (
          <button
            key={tag.id}
            onClick={() => toggle(tag.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border-2 transition-all ${
              isSelected
                ? `${colors.bg} border-current ${colors.text}`
                : 'border-gray-200 hover:border-gray-300 text-gray-600'
            }`}
          >
            <span
              className={`w-3 h-3 rounded-full shrink-0 ${colors.bg} border ${colors.text.replace('text', 'border')}`}
            />
            <span className="text-sm font-medium">{tag.name}</span>
            {isSelected && <span className="ml-auto text-xs">✓</span>}
          </button>
        );
      })}
      <button
        onClick={handleApply}
        className={`mt-3 w-full text-white text-sm font-medium py-2 rounded-lg transition-colors ${
          applied ? 'bg-green-500' : 'bg-purple-500 hover:bg-purple-600'
        }`}
      >
        {applied ? '✓ Aplicado!' : `Aplicar ${selected.size} etiqueta${selected.size !== 1 ? 's' : ''}`}
      </button>
    </div>
  );
}
