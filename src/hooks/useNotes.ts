import { useState, useCallback } from "react";
import { apiClient } from "@/services";
import { Note } from "@/types";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchNotes = useCallback(async (contactId: string) => {
    setLoading(true);
    setError(null);

    const response = await apiClient.get<Note[]>(
      `/api/notes?contactId=${contactId}`
    );

    if (response.success) {
      setNotes(response.data);
    } else {
      setError(response.errorMessage);
    }

    setLoading(false);
  }, []);

  const addNote = useCallback(
    async (contactId: string, content: string) => {
      if (!content.trim()) return;

      setSaving(true);

      const optimisticNote: Note = {
        id: `temp-${Date.now()}`,
        contactId,
        content: content.trim(),
        timestamp: new Date().toISOString(),
      };

      setNotes((prev) => [...prev, optimisticNote]);

      const response = await apiClient.post<Note>("/api/notes", {
        contactId,
        content: content.trim(),
      });

      if (response.success) {
        setNotes((prev) =>
          prev.map((note) =>
            note.id === optimisticNote.id ? response.data : note
          )
        );
      } else {
        setNotes((prev) => prev.filter((note) => note.id !== optimisticNote.id));
        setError(response.errorMessage);
      }

      setSaving(false);
    },
    []
  );

  const clearNotes = useCallback(() => {
    setNotes([]);
    setError(null);
  }, []);

  return {
    notes,
    loading,
    error,
    saving,
    fetchNotes,
    addNote,
    clearNotes,
  };
}
