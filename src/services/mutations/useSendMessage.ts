"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Message } from "@/types";

interface SendMessageParams {
  contactId: string;
  content: string;
}

export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      contactId,
      content,
    }: SendMessageParams): Promise<Message> => {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contactId, content }),
      });

      if (!response.ok) throw new Error("Falha ao enviar mensagem");
      return response.json();
    },

    onMutate: async (newMessage) => {
      await queryClient.cancelQueries({
        queryKey: ["messages", newMessage.contactId],
      });

      const previousMessages = queryClient.getQueryData<Message[]>([
        "messages",
        newMessage.contactId,
      ]);

      if (previousMessages) {
        const optimisticMessage: Message = {
          id: Math.random().toString(36).substring(7),
          contactId: newMessage.contactId,
          content: newMessage.content,
          direction: "outbound",
          status: "sent",
          timestamp: new Date().toISOString(),
        };

        queryClient.setQueryData(
          ["messages", newMessage.contactId],
          [...previousMessages, optimisticMessage],
        );
      }

      return { previousMessages };
    },

    onError: (err, newMessage, context) => {
      if (context?.previousMessages) {
        queryClient.setQueryData(
          ["messages", newMessage.contactId],
          context.previousMessages,
        );
      }
    },
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["messages", variables.contactId],
      });
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });
};
