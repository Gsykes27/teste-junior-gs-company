import { Tag } from "@/types";
import { useQuery } from "@tanstack/react-query";

export function useTagsTypeContact() {
  return useQuery({
    queryKey: ["tags-type-contact"],
    queryFn: async (): Promise<Tag[]> => {
      const response = await fetch("/api/tags");
      if (!response.ok) throw new Error("Falha ao carregar tags");
      return response.json();
    },
  });
}
