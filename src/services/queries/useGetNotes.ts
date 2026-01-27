"use client";

import { useQuery } from "@tanstack/react-query";

import { Note } from "@/types";

export const useGetNotes = (contactId: string | null) => {
  return useQuery({
    queryKey: ["note-messages", contactId],
    queryFn: async (): Promise<Note[]> => {
      if (!contactId) return [];
      const response = await fetch(`/api/notes?contactId=${contactId}`);
      if (!response.ok) throw new Error("Falha ao carregar notas");
      const data = await response.json();
      return data.map((note: Note) => ({ ...note, isNote: true }));
    },
    enabled: !!contactId,
  });
};
