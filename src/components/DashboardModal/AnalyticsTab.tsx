'use client';

import { useAnalytics } from '@/hooks/useApi';

function BarColumn({
  label,
  value,
  pct,
  color,
}: {
  label: string;
  value: number;
  pct: number;
  color: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 flex-1">
      <span className="text-xs font-semibold text-gray-700">{value.toLocaleString('pt-BR')}</span>
      <div className="relative w-full bg-gray-200 rounded-lg overflow-hidden" style={{ height: 80 }}>
        <div
          className={`absolute bottom-0 w-full ${color} rounded-lg transition-all duration-700`}
          style={{ height: `${pct}%` }}
        />
      </div>
      <span className="text-[10px] text-gray-500">{label}</span>
    </div>
  );
}

export function AnalyticsTab() {
  const { data: stats, isLoading } = useAnalytics();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-gray-100 rounded-2xl p-5 animate-pulse h-28" />
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const avgMinutes = Math.floor(stats.averageResponseTime / 60);
  const avgSeconds = stats.averageResponseTime % 60;

  const cards = [
    { label: 'Chats Ativos', value: stats.activeChats, icon: '💬', color: 'bg-blue-50 border-blue-100', textColor: 'text-blue-700' },
    { label: 'Aguardando', value: stats.waitingChats, icon: '⏳', color: 'bg-orange-50 border-orange-100', textColor: 'text-orange-700' },
    { label: 'Tempo Médio', value: `${avgMinutes}m ${avgSeconds}s`, icon: '⚡', color: 'bg-yellow-50 border-yellow-100', textColor: 'text-yellow-700' },
    { label: 'Enviadas Hoje', value: stats.messagesSentToday.toLocaleString('pt-BR'), icon: '📤', color: 'bg-green-50 border-green-100', textColor: 'text-green-700' },
    { label: 'Recebidas Hoje', value: stats.messagesReceivedToday.toLocaleString('pt-BR'), icon: '📥', color: 'bg-purple-50 border-purple-100', textColor: 'text-purple-700' },
  ];

  const total = stats.messagesSentToday + stats.messagesReceivedToday;
  const sentPct = Math.round((stats.messagesSentToday / total) * 100);
  const recvPct = 100 - sentPct;
  const attendancePct = Math.round(
    (stats.activeChats / (stats.activeChats + stats.waitingChats)) * 100
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Visão Geral</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {cards.map((card) => (
            <div key={card.label} className={`rounded-2xl border p-5 ${card.color}`}>
              <div className="text-2xl mb-2">{card.icon}</div>
              <div className={`text-2xl font-bold ${card.textColor}`}>{card.value}</div>
              <div className="text-xs text-gray-500 mt-1">{card.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Volume de Mensagens Hoje
        </h3>
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
          <div className="flex items-end gap-6 h-32 mb-3">
            <BarColumn label="Enviadas" value={stats.messagesSentToday} pct={sentPct} color="bg-green-400" />
            <BarColumn label="Recebidas" value={stats.messagesReceivedToday} pct={recvPct} color="bg-blue-400" />
          </div>
          <div className="flex gap-5 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-green-400 inline-block" /> Enviadas ({sentPct}%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-blue-400 inline-block" /> Recebidas ({recvPct}%)
            </span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Taxa de Atendimento
        </h3>
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 flex items-center gap-6">
          <div className="relative w-24 h-24 shrink-0">
            <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15.9" fill="none"
                stroke="#10b981" strokeWidth="3"
                strokeDasharray={`${attendancePct} 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-gray-800">{attendancePct}%</span>
            </div>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Em atendimento ativo</p>
            <p className="text-xs text-gray-500 mt-1">
              <span className="text-green-600 font-medium">{stats.activeChats}</span> ativos ·{' '}
              <span className="text-orange-500 font-medium">{stats.waitingChats}</span> aguardando
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Tempo médio de resposta:{' '}
              <strong className="text-gray-600">{avgMinutes}m {avgSeconds}s</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
