import { useState, useCallback, useEffect } from "react";
import { apiClient } from "@/services";
import { Queue } from "@/types";

export function useQueues() {
  const [queues, setQueues] = useState<Queue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQueues = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get<Queue[]>("/api/queues");

      if (!response.success) {
        throw new Error(response.errorMessage);
      }

      setQueues(response.data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erro ao buscar analytics");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQueues();
  }, [fetchQueues]);

  const activeQueues = queues.filter((q) => q.isActive);
  const inactiveQueues = queues.filter((q) => !q.isActive);

  return {
    queues,
    activeQueues,
    inactiveQueues,
    loading,
    error,
    fetchQueues,
  };
}
