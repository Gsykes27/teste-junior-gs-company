export function formatTime(timestamp?: string) {
  if (!timestamp) return "";

  const date = new Date(timestamp);
  return date.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
