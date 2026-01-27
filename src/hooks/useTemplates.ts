import { useState, useCallback, useEffect } from "react";
import { apiClient } from "@/services";
import { MessageTemplate } from "@/types";

export function useTemplates() {
  const [templates, setTemplates] = useState<MessageTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTemplates = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get<MessageTemplate[]>("/api/templates");

      if (!response.success) {
        throw new Error(response.errorMessage);
      }

      setTemplates(response.data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erro ao buscar templates");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTemplates();
  }, [fetchTemplates]);

  return {
    templates,
    loading,
    error,
    fetchTemplates,
  };
}
