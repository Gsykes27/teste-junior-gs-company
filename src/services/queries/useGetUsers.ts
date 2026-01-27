"use client";

import { useQuery } from "@tanstack/react-query";

import { User } from "@/types";

export const useGetUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: async (): Promise<User[]> => {
      const response = await fetch("/api/users");
      if (!response.ok) throw new Error("Falha ao carregar equipe");
      return response.json();
    },
  });
};
