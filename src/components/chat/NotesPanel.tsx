"use client";

import { useState, useEffect } from "react";
import { StickyNote, Plus, X } from "lucide-react";
import { useNotes } from "@/hooks";
import { formatRelativeTime } from "@/utils";

interface NotesPanelProps {
  contactId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function NotesPanel({ contactId, isOpen, onClose }: NotesPanelProps) {
  const { notes, loading, error, saving, fetchNotes, addNote, clearNotes } =
    useNotes();
  const [newNote, setNewNote] = useState("");

  useEffect(() => {
    if (isOpen && contactId) {
      fetchNotes(contactId);
    } else {
      clearNotes();
    }
  }, [isOpen, contactId, fetchNotes, clearNotes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim() || saving) return;

    await addNote(contactId, newNote);
    setNewNote("");
  };

  if (!isOpen) return null;

  return (
    <div className="w-80 border-l border-gray-200 bg-white flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <StickyNote className="w-5 h-5 text-yellow-500" />
          <h3 className="font-medium text-gray-800">Notas Internas</h3>
        </div>
        <button
          onClick={onClose}
          className="cursor-pointer text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading && (
          <div className="text-center text-sm text-gray-500">Carregando...</div>
        )}

        {error && (
          <div className="text-center text-sm text-red-500">{error}</div>
        )}

        {!loading && !error && notes.length === 0 && (
          <div className="text-center text-sm text-gray-500 py-8">
            Nenhuma nota ainda
          </div>
        )}

        {!loading &&
          !error &&
          notes.map((note) => (
            <div
              key={note.id}
              className="bg-yellow-50 border border-yellow-200 rounded-lg p-3"
            >
              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                {note.content}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                {formatRelativeTime(note.timestamp)}
              </p>
            </div>
          ))}
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Adicionar nota..."
            disabled={saving}
            className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!newNote.trim() || saving}
            className="cursor-pointer p-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
