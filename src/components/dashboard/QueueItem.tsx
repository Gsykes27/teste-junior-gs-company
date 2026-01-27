import { Queue } from "@/types";
import { ArrowRightLeft } from "lucide-react";

export function QueueItem({
  queue,
  onTransfer,
}: {
  queue: Queue;
  onTransfer: (queue: Queue) => void;
}) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
      <div
        className="w-3 h-3 rounded-full shrink-0"
        style={{ backgroundColor: queue.color }}
      />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900">{queue.name}</p>
      </div>
      {queue.isActive && (
        <button
          onClick={() => onTransfer(queue)}
          className="cursor-pointer opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
          title="Transferir atendimento"
        >
          <ArrowRightLeft className="w-4 h-4" />
        </button>
      )}
      <span
        className={`text-xs px-2 py-1 rounded-full ${
          queue.isActive
            ? "bg-green-100 text-green-700"
            : "bg-gray-100 text-gray-600"
        }`}
      >
        {queue.isActive ? "Ativa" : "Inativa"}
      </span>
    </div>
  );
}
