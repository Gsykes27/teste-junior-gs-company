"use client";

import { useCampaigns, useTemplates } from "@/hooks";
import { Megaphone, FileText, Clock, Play, CheckCircle } from "lucide-react";
import { CampaignsSkeleton } from "../Skeletons";
import { CampaignItem } from "./CampaignItem";
import { CreateCampaignForm } from "./CreateCampaignForm";
import { ActionError } from "../ActionError";

export function CampaignsCard() {
  const {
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
  } = useCampaigns();

  const { templates } = useTemplates();

  const viewState = (() => {
    if (loading) return "loading";
    if (error) return "error";
    if (campaigns.length === 0) return "empty";
    return "list";
  })();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <h2 className="font-semibold text-gray-900">Campanhas</h2>
            <p className="text-sm text-gray-500">
              {campaigns.length}{" "}
              {campaigns.length === 1 ? "campanha" : "campanhas"}
            </p>
          </div>
        </div>

        <CreateCampaignForm
          templates={templates}
          creating={creating}
          onSubmit={createCampaign}
        />
      </div>

      {viewState === "loading" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <CampaignsSkeleton />
        </div>
      )}

      {viewState === "error" && (
        <ActionError message={error} onRetry={fetchCampaigns} />
      )}

      {viewState === "empty" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Megaphone className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">
              Nenhuma campanha criada
            </h3>
            <p className="text-sm text-gray-500">
              Crie sua primeira campanha de disparo em massa
            </p>
          </div>
        </div>
      )}

      {viewState === "list" && (
        <div className="grid gap-6 lg:grid-cols-2">
          {draftCampaigns.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-4 h-4 text-gray-500" />
                <h3 className="font-medium text-gray-700">
                  Rascunhos ({draftCampaigns.length})
                </h3>
              </div>
              <div className="space-y-3">
                {draftCampaigns.map((campaign) => (
                  <CampaignItem key={campaign.id} campaign={campaign} />
                ))}
              </div>
            </div>
          )}

          {scheduledCampaigns.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-blue-500" />
                <h3 className="font-medium text-gray-700">
                  Agendadas ({scheduledCampaigns.length})
                </h3>
              </div>
              <div className="space-y-3">
                {scheduledCampaigns.map((campaign) => (
                  <CampaignItem key={campaign.id} campaign={campaign} />
                ))}
              </div>
            </div>
          )}

          {runningCampaigns.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Play className="w-4 h-4 text-yellow-500" />
                <h3 className="font-medium text-gray-700">
                  Em Execução ({runningCampaigns.length})
                </h3>
              </div>
              <div className="space-y-3">
                {runningCampaigns.map((campaign) => (
                  <CampaignItem key={campaign.id} campaign={campaign} />
                ))}
              </div>
            </div>
          )}

          {completedCampaigns.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <h3 className="font-medium text-gray-700">
                  Concluídas ({completedCampaigns.length})
                </h3>
              </div>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {completedCampaigns.map((campaign) => (
                  <CampaignItem key={campaign.id} campaign={campaign} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
