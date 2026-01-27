import { useState, useCallback, useEffect } from "react";
import { apiClient } from "@/services";
import { Campaign } from "@/types";

interface CreateCampaignData {
  name: string;
  scheduledAt?: string;
  messageTemplateId?: string;
}

export function useCampaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const fetchCampaigns = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get<Campaign[]>("/api/campaigns");

      if (!response.success) {
        throw new Error(response.errorMessage);
      }

      setCampaigns(response.data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erro ao buscar campanhas");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const createCampaign = useCallback(async (data: CreateCampaignData) => {
    try {
      setCreating(true);

      const response = await apiClient.post<Campaign>("/api/campaigns", data);

      if (!response.success) {
        throw new Error(response.errorMessage);
      }

      setCampaigns((prev) => [response.data, ...prev]);
      return response.data;
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erro ao criar campanha");
      }
      return null;
    } finally {
      setCreating(false);
    }
  }, []);

  useEffect(() => {
    fetchCampaigns();
  }, [fetchCampaigns]);

  const draftCampaigns = campaigns.filter((c) => c.status === "draft");
  const scheduledCampaigns = campaigns.filter((c) => c.status === "scheduled");
  const runningCampaigns = campaigns.filter((c) => c.status === "running");
  const completedCampaigns = campaigns.filter((c) => c.status === "completed");

  return {
    campaigns,
    draftCampaigns,
    scheduledCampaigns,
    runningCampaigns,
    completedCampaigns,
    loading,
    error,
    creating,
    fetchCampaigns,
    createCampaign,
  };
}
