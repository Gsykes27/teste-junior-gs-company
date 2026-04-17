"use client";
import { Tag } from "@/types";
import React from "react";

type FilterBarProps = {
  value: string;
  onChange: (value: string) => void;
  onlineOnly: boolean;
  onToggleOnlineOnly: () => void;
  unreadOnly: boolean;
  onToggleUnreadOnly: () => void;
  tags: Tag[];
  selectedTagId: string;
  onChangeSelectedTagId: (tagId: string) => void;
  placeholder?: string;
};

function ToggleChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "text-xs font-medium px-2.5 py-1 rounded-full border transition-colors",
        active
          ? "bg-blue-100 text-blue-700 border-blue-200"
          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50",
      ].join(" ")}
      aria-pressed={active}
    >
      {children}
    </button>
  );
}

export function FilterBar({
  value,
  onChange,
  onlineOnly,
  onToggleOnlineOnly,
  unreadOnly,
  onToggleUnreadOnly,
  tags,
  selectedTagId,
  onChangeSelectedTagId,
  placeholder = "Buscar contato...",
}: FilterBarProps) {
  return (
    <div>
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        <svg
          className="w-4 h-4 text-gray-400 absolute left-3 top-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <div className="flex flex-wrap gap-2 mt-2 items-center">
        <ToggleChip active={onlineOnly} onClick={onToggleOnlineOnly}>
          Online
        </ToggleChip>
        <ToggleChip active={unreadOnly} onClick={onToggleUnreadOnly}>
          Não lidas
        </ToggleChip>

        <div className="ml-auto w-full sm:w-auto">
          <select
            value={selectedTagId}
            onChange={(e) => onChangeSelectedTagId(e.target.value)}
            className="w-full sm:w-auto text-xs font-medium px-2.5 py-1 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Filtrar por tag"
          >
            <option value="">Todas as tags</option>
            {tags.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
