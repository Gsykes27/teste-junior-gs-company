'use client';

import React, { useEffect, useState } from 'react';
import { DashboardStats } from '@/types';

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-4 text-center text-gray-500">A carregar métricas...</div>;
  if (!stats) return null;

  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      {/* Chats Ativos */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Atendimentos Ativos</p>
        <p className="text-2xl font-black text-blue-600">{stats.activeChats}</p>
      </div>

      {/* Tempo Médio */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">T. Médio de Resposta</p>
        <p className="text-2xl font-black text-green-600">{stats.averageResponseTime}s</p>
      </div>

      {/* Volume de Mensagens (Barra Visual) */}
      <div className="col-span-2 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-end mb-2">
          <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Volume de Mensagens (Hoje)</p>
          <span className="text-[10px] text-gray-500">{stats.messagesSentToday + stats.messagesReceivedToday} total</span>
        </div>
        <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden flex">
          <div 
            style={{ width: `${(stats.messagesSentToday / (stats.messagesSentToday + stats.messagesReceivedToday)) * 100}%` }}
            className="bg-blue-500 h-full"
            title={`Enviadas: ${stats.messagesSentToday}`}
          />
          <div 
            style={{ width: `${(stats.messagesReceivedToday / (stats.messagesSentToday + stats.messagesReceivedToday)) * 100}%` }}
            className="bg-green-400 h-full"
            title={`Recebidas: ${stats.messagesReceivedToday}`}
          />
        </div>
        <div className="flex gap-4 mt-2">
          <div className="flex items-center gap-1 text-[10px] text-gray-500">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Enviadas
          </div>
          <div className="flex items-center gap-1 text-[10px] text-gray-500">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span> Recebidas
          </div>
        </div>
      </div>
    </div>
  );
}