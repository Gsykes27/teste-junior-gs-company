export type StatusType = "active" | "inactive";

export function Status({ status }: { status?: StatusType }) {
  if (!status) return null;

  const config = {
    active: {
      label: "Online",
      color: "bg-green-500",
    },
    inactive: {
      label: "Offline",
      color: "bg-red-500",
    },
  };

  const current = config[status];

  return (
    <span className="flex items-center gap-1 text-xs text-gray-500">
      <span className={`w-2 h-2 rounded-full ${current.color}`} />
      {current.label}
    </span>
  );
}
