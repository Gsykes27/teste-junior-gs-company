'use client';

import { useState } from 'react';
import { Queue } from '@/types';

export function QueuesPanel({ queues }: { queues: Queue[] }) {
  const [transferred, setTransferred] = useState<string | null>(null);

  if (transferred) {
    const q = queues.find((q) => q.id === transferred);
    return (
      <div className="p-6 text-center space-y-3">
        <div className="text-4xl">✅</div>
        <p className="font-semibold text-gray-800 text-sm">Transferido!</p>
        <p className="text-xs text-gray-500">
          Atendimento enviado para <strong>{q?.name}</strong>.
        </p>
        <button
          onClick={() => setTransferred(null)}
          className="text-xs text-blue-500 hover:underline"
        >
          Transferir novamente
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-2">
      <p className="text-xs text-gray-500 mb-3">Escolha a fila de destino:</p>
      {queues.map((queue) => (
        <button
          key={queue.id}
          onClick={() => setTransferred(queue.id)}
          disabled={!queue.isActive}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all ${
            queue.isActive
              ? 'border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700'
              : 'border-gray-100 text-gray-400 cursor-not-allowed bg-gray-50'
          }`}
        >
          <span
            className="w-3 h-3 rounded-full shrink-0"
            style={{ backgroundColor: queue.color }}
          />
          <span className="text-sm font-medium flex-1 text-left">{queue.name}</span>
          {!queue.isActive && <span className="text-[10px] text-gray-400">Inativa</span>}
        </button>
      ))}
    </div>
  );
}
