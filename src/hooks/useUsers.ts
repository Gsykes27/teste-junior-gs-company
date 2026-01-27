import { useState, useCallback, useEffect } from "react";
import { apiClient } from "@/services";
import { User } from "@/types";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get<User[]>("/api/users");

      if (!response.success) {
        throw new Error(response.errorMessage);
      }

      setUsers(response.data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erro ao buscar users");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const onlineUsers = users.filter((u) => u.isOnline);
  const offlineUsers = users.filter((u) => !u.isOnline);

  return {
    users,
    onlineUsers,
    offlineUsers,
    loading,
    error,
    fetchUsers,
  };
}
