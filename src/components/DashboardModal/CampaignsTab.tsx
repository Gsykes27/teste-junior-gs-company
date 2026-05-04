'use client';

import { useCampaigns } from '@/hooks/useApi';

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  completed: { label: 'Concluída', color: 'bg-green-100 text-green-700' },
  scheduled: { label: 'Agendada', color: 'bg-blue-100 text-blue-700' },
  running: { label: 'Em andamento', color: 'bg-yellow-100 text-yellow-700' },
  draft: { label: 'Rascunho', color: 'bg-gray-100 text-gray-600' },
  failed: { label: 'Falhou', color: 'bg-red-100 text-red-700' },
  paused: { label: 'Pausada', color: 'bg-orange-100 text-orange-700' },
};

function ProgressBar({ label, pct, color }: { label: string; pct: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-gray-400 w-16 text-right">{label}</span>
      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-700`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-[10px] text-gray-500 w-8">{pct}%</span>
    </div>
  );
}

export function CampaignsTab() {
  const { data: campaigns = [], isLoading } = useCampaigns();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2].map((i) => (
          <div key={i} className="bg-gray-100 rounded-2xl p-5 animate-pulse h-36" />
        ))}
      </div>
    );
  }

  if (campaigns.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-4xl mb-3">📣</p>
        <p className="text-sm">Nenhuma campanha encontrada.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Campanhas</h3>
        <span className="text-xs text-gray-400">{campaigns.length} total</span>
      </div>

      {campaigns.map((campaign) => {
        const cfg = STATUS_CONFIG[campaign.status] ?? { label: campaign.status, color: 'bg-gray-100 text-gray-600' };
        const deliveredPct = campaign.stats.total > 0
          ? Math.round((campaign.stats.delivered / campaign.stats.total) * 100) : 0;
        const readPct = campaign.stats.total > 0
          ? Math.round((campaign.stats.read / campaign.stats.total) * 100) : 0;

        return (
          <div key={campaign.id} className="border border-gray-200 rounded-2xl p-5 hover:border-blue-200 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-gray-800">{campaign.name}</h4>
                <p className="text-xs text-gray-400 mt-0.5">
                  Criada em {new Date(campaign.createdAt).toLocaleDateString('pt-BR')}
                  {campaign.scheduledAt &&
                    ` · Agendada para ${new Date(campaign.scheduledAt).toLocaleDateString('pt-BR')}`}
                </p>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 ml-3 ${cfg.color}`}>
                {cfg.label}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center mb-3">
              {[
                { label: 'Total', value: campaign.stats.total },
                { label: 'Enviadas', value: campaign.stats.sent },
                { label: 'Entregues', value: campaign.stats.delivered },
                { label: 'Lidas', value: campaign.stats.read },
              ].map((s) => (
                <div key={s.label} className="bg-gray-50 rounded-xl p-2">
                  <div className="text-base font-bold text-gray-800">{s.value.toLocaleString('pt-BR')}</div>
                  <div className="text-[10px] text-gray-400">{s.label}</div>
                </div>
              ))}
            </div>

            {campaign.stats.total > 0 && (
              <div className="space-y-1.5">
                <ProgressBar label="Entregues" pct={deliveredPct} color="bg-green-400" />
                <ProgressBar label="Lidas" pct={readPct} color="bg-blue-400" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
