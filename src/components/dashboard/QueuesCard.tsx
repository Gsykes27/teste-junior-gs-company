"use client";

import { useQueues } from "@/hooks";
import { Queue } from "@/types";
import { Layers } from "lucide-react";
import { useState } from "react";
import { QueuesSkeleton } from "../Skeletons";
import { QueueItem } from "./QueueItem";

export function QueuesCard() {
  const { queues, activeQueues, loading, error, fetchQueues } = useQueues();
  const [transferQueue, setTransferQueue] = useState<Queue | null>(null);

  const handleTransfer = (queue: Queue) => {
    setTransferQueue(queue);
    setTimeout(() => {
      setTransferQueue(null);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-purple-600" />
          <h2 className="font-semibold text-gray-900">Filas de Atendimento</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            {activeQueues.length} ativas
          </span>
        </div>
      </div>

      {transferQueue && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700">
          Atendimento transferido para {transferQueue.name}!
        </div>
      )}

      {loading && <QueuesSkeleton />}

      {error && (
        <div className="text-center py-4">
          <p className="text-sm text-red-500">{error}</p>
          <button
            onClick={fetchQueues}
            className="cursor-pointer text-sm text-blue-600 hover:underline mt-2"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-1">
          {queues.map((queue) => (
            <QueueItem
              key={queue.id}
              queue={queue}
              onTransfer={handleTransfer}
            />
          ))}
        </div>
      )}
    </div>
  );
}
