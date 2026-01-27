"use client";

import { useState, useRef, useEffect } from "react";
import { FileText, X } from "lucide-react";
import { useTemplates } from "@/hooks";
import { MessageTemplate } from "@/types";

interface TemplatesPopoverProps {
  onSelect: (template: MessageTemplate) => void;
}

export function TemplatesPopover({ onSelect }: TemplatesPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { templates, loading, error } = useTemplates();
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

  const handleSelect = (template: MessageTemplate) => {
    onSelect(template);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={popoverRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer p-2 text-gray-700 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors mb-2"
        title="Templates de resposta"
      >
        <FileText className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="absolute bottom-12 left-0 w-72 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="flex items-center justify-between p-3 border-b border-gray-100">
            <h3 className="font-medium text-gray-800">Templates</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="cursor-pointer text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-60 overflow-y-auto">
            {loading && (
              <div className="p-4 text-center text-sm text-gray-500">
                Carregando...
              </div>
            )}

            {error && (
              <div className="p-4 text-center text-sm text-red-500">
                {error}
              </div>
            )}

            {!loading && !error && templates.length === 0 && (
              <div className="p-4 text-center text-sm text-gray-500">
                Nenhum template disponível
              </div>
            )}

            {!loading &&
              !error &&
              templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => handleSelect(template)}
                  className="cursor-pointer w-full text-left p-3 hover:bg-gray-50 border-b border-gray-50 last:border-0 transition-colors"
                >
                  <p className="font-medium text-sm text-gray-800">
                    {template.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {template.content}
                  </p>
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
