import { useState, useCallback, useEffect } from "react";
import { apiClient } from "@/services";
import { Settings } from "@/types";

export function useSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get<Settings>("/api/settings");

      if (!response.success) {
        throw new Error(response.errorMessage);
      }

      setSettings(response.data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erro ao buscar settings");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const updateSettings = useCallback(
    async (updates: Partial<Settings>) => {
      if (!settings) return;

      setSaving(true);

      const optimisticSettings = { ...settings, ...updates };
      setSettings(optimisticSettings);

      const response = await apiClient.patch<Settings>(
        "/api/settings",
        updates,
      );

      if (response.success) {
        setSettings(response.data);
      } else {
        setSettings(settings);
        setError(response.errorMessage);
      }

      setSaving(false);
    },
    [settings],
  );

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  return {
    settings,
    loading,
    error,
    saving,
    fetchSettings,
    updateSettings,
  };
}
