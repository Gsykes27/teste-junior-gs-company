import { Campaign } from "@/types";

const STATUS_CONFIG: Record<
  Campaign["status"],
  { label: string; className: string }
> = {
  draft: {
    label: "Rascunho",
    className: "bg-gray-100 text-gray-700",
  },
  scheduled: {
    label: "Agendada",
    className: "bg-blue-100 text-blue-700",
  },
  running: {
    label: "Em execução",
    className: "bg-yellow-100 text-yellow-700",
  },
  completed: {
    label: "Concluída",
    className: "bg-green-100 text-green-700",
  },
  failed: {
    label: "Falhou",
    className: "bg-red-100 text-red-700",
  },
};

export function CampaignStatusBadge({ status }: { status: Campaign["status"] }) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`text-xs font-medium px-2.5 py-1 rounded-full ${config.className}`}
    >
      {config.label}
    </span>
  );
}
