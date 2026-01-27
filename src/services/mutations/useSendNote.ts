"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Message, Note } from "@/types";

interface SendNoteParams {
  contactId: string;
  content: string;
}

export const useSendNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      contactId,
      content,
    }: SendNoteParams): Promise<Message> => {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contactId, content }),
      });

      if (!response.ok) throw new Error("Falha ao enviar nota");
      return response.json();
    },

    onMutate: async (newMessage) => {
      await queryClient.cancelQueries({
        queryKey: ["note-messages", newMessage.contactId],
      });

      const previousNotes = queryClient.getQueryData<Note[]>([
        "note-messages",
        newMessage.contactId,
      ]);

      if (previousNotes) {
        const optimisticMessage: Note = {
          id: Math.random().toString(36).substring(7),
          contactId: newMessage.contactId,
          content: newMessage.content,
          timestamp: new Date().toISOString(),
          isNote: true,
        };

        queryClient.setQueryData(
          ["note-messages", newMessage.contactId],
          [...previousNotes, optimisticMessage],
        );
      }

      return { previousNotes };
    },

    onError: (err, newMessage, context) => {
      if (context?.previousNotes) {
        queryClient.setQueryData(
          ["note-messages", newMessage.contactId],
          context.previousNotes,
        );
      }
    },
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["note-messages", variables.contactId],
      });
    },
  });
};
