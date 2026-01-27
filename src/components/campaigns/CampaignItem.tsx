import { Campaign } from "@/types";
import { Calendar, Send, CheckCircle, XCircle, Eye } from "lucide-react";
import { CampaignStatusBadge } from "./CampaignStatusBadge";
import { formatDate } from "@/utils";

export function CampaignItem({ campaign }: { campaign: Campaign }) {
  const { stats } = campaign;
  const progressPercentage =
    stats.total > 0 ? Math.round((stats.sent / stats.total) * 100) : 0;

  return (
    <div className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium text-gray-900">{campaign.name}</h3>
        <CampaignStatusBadge status={campaign.status} />
      </div>

      {campaign.status === "running" && (
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>Progresso</span>
            <span>{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-4 text-xs text-gray-500">
        {campaign.scheduledAt && (
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(campaign.scheduledAt)}</span>
          </div>
        )}

        <div className="flex items-center gap-1">
          <Send className="w-3.5 h-3.5" />
          <span>
            {stats.sent}/{stats.total} enviadas
          </span>
        </div>

        <div className="flex items-center gap-1">
          <CheckCircle className="w-3.5 h-3.5 text-green-500" />
          <span>{stats.delivered} entregues</span>
        </div>

        <div className="flex items-center gap-1">
          <Eye className="w-3.5 h-3.5 text-blue-500" />
          <span>{stats.read} lidas</span>
        </div>

        {stats.failed > 0 && (
          <div className="flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5 text-red-500" />
            <span>{stats.failed} falharam</span>
          </div>
        )}
      </div>
    </div>
  );
}
