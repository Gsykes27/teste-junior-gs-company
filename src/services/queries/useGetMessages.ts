"use client";

import { useQuery } from "@tanstack/react-query";

import { Message } from "@/types";

export const useGetMessages = (contactId: string | null) => {
  return useQuery({
    queryKey: ["messages", contactId],
    queryFn: async (): Promise<Message[]> => {
      if (!contactId) return [];
      const response = await fetch(`/api/messages?contactId=${contactId}`);
      if (!response.ok) throw new Error("Falha ao carregar mensagens");
      return response.json();
    },
    enabled: !!contactId,
  });
};
