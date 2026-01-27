"use client";

import { useAnalytics } from "@/hooks";
import {
  MessageSquare,
  Clock,
  Users,
  TrendingUp,
  Hourglass,
} from "lucide-react";
import { StatsSkeleton } from "../Skeletons";
import { StatItem } from "./StatItem";
import { MessagesChart } from "./MessagesChart";
import { formatTime } from "@/utils";

export function StatsCard() {
  const { stats, loading, error, fetchStats } = useAnalytics();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-600" />
          <h2 className="font-semibold text-gray-900">Dashboard</h2>
        </div>
      </div>

      {loading && <StatsSkeleton />}

      {error && (
        <div className="text-center py-4">
          <p className="text-sm text-red-500">{error}</p>
          <button
            onClick={fetchStats}
            className="cursor-pointer text-sm text-blue-600 hover:underline mt-2"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && stats && (
        <div className="grid grid-cols-2 gap-4">
          <StatItem
            icon={Users}
            label="Chats Ativos"
            value={stats.activeChats}
            color="bg-blue-500"
          />
          <StatItem
            icon={Hourglass}
            label="Na Espera"
            value={stats.waitingChats}
            color="bg-yellow-500"
          />
          <StatItem
            icon={Clock}
            label="Tempo Médio"
            value={formatTime(stats.averageResponseTime)}
            color="bg-purple-500"
          />
          <StatItem
            icon={MessageSquare}
            label="Mensagens Hoje"
            value={stats.messagesSentToday + stats.messagesReceivedToday}
            color="bg-green-500"
          />
        </div>
      )}

      {!loading && !error && stats && (
        <div className="mt-6 pt-6 border-t border-gray-100">
          <h3 className="text-sm font-medium text-gray-700 mb-4">
            Fluxo de Mensagens
          </h3>
          <MessagesChart
            sent={stats.messagesSentToday}
            received={stats.messagesReceivedToday}
          />
        </div>
      )}
    </div>
  );
}
