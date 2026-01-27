"use client";

import { useQuery } from "@tanstack/react-query";

import { Contact } from "@/types";

export const useGetContacts = () => {
  return useQuery({
    queryKey: ["contacts"],
    queryFn: async (): Promise<Contact[]> => {
      const response = await fetch("/api/contacts");
      if (!response.ok) throw new Error("Falha ao carregar contatos");
      return response.json();
    },
  });
};
