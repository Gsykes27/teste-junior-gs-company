export function formatPhone(phone?: string): string {
  if (!phone) return "";

  const digits = phone.replace(/\D/g, "");

  const cleaned = digits.startsWith("55") ? digits.slice(2) : digits;

  if (cleaned.length <= 10) {
    return cleaned.replace(/(\d{2})(\d{4})(\d{0,4})/, (_, ddd, part1, part2) =>
      part2 ? `(${ddd}) ${part1}-${part2}` : `(${ddd}) ${part1}`,
    );
  }

  return cleaned.replace(/(\d{2})(\d{5})(\d{0,4})/, (_, ddd, part1, part2) =>
    part2 ? `(${ddd}) ${part1}-${part2}` : `(${ddd}) ${part1}`,
  );
}
