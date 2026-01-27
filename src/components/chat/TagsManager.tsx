"use client";

import { useState, useRef, useEffect } from "react";
import { Tag as TagIcon, X, Check } from "lucide-react";
import { useTags } from "@/hooks";

const TAG_COLORS: Record<string, string> = {
  red: "bg-red-100 text-red-700 border-red-200",
  green: "bg-green-100 text-green-700 border-green-200",
  blue: "bg-blue-100 text-blue-700 border-blue-200",
  yellow: "bg-yellow-100 text-yellow-700 border-yellow-200",
};

interface TagsManagerProps {
  currentTags: string[];
  onTagsChange: (tags: string[]) => void;
}

export function TagsManager({ currentTags, onTagsChange }: TagsManagerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { tags, loading } = useTags();
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTag = (tagName: string) => {
    if (currentTags.includes(tagName)) {
      onTagsChange(currentTags.filter((t) => t !== tagName));
    } else {
      onTagsChange([...currentTags, tagName]);
    }
  };

  const getTagColor = (color: string) => {
    return TAG_COLORS[color] || TAG_COLORS.gray;
  };

  return (
    <div className="relative" ref={popoverRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
        title="Gerenciar etiquetas"
      >
        <TagIcon className="w-5 h-5" />
      </button>

      {isOpen && (
        <div className="absolute top-12 right-0 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="flex items-center justify-between p-3 border-b border-gray-100">
            <h3 className="font-medium text-gray-800">Etiquetas</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="cursor-pointer text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-60 overflow-y-auto p-2">
            {loading && (
              <div className="p-4 text-center text-sm text-gray-500">
                Carregando...
              </div>
            )}

            {!loading && tags.length === 0 && (
              <div className="p-4 text-center text-sm text-gray-500">
                Nenhuma etiqueta disponível
              </div>
            )}

            {!loading &&
              tags.map((tag) => {
                const isSelected = currentTags.includes(tag.name);
                return (
                  <button
                    key={tag.id}
                    onClick={() => toggleTag(tag.name)}
                    className={`cursor-pointer w-full flex items-center justify-between p-2 rounded-lg mb-1 transition-colors ${getTagColor(tag.color)}`}
                  >
                    <span className="text-sm font-medium">{tag.name}</span>
                    {isSelected && <Check className="w-4 h-4" />}
                  </button>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
