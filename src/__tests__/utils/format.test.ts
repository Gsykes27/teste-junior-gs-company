import { formatTime, formatTimestamp } from '@/utils/format';

describe('formatTime', () => {
  it('retorna string no formato HH:MM', () => {
    const ts = new Date('2024-01-15T10:30:00').toISOString();
    const result = formatTime(ts);
    expect(result).toMatch(/^\d{2}:\d{2}$/);
  });

  it('aceita qualquer timestamp ISO válido', () => {
    const timestamps = [
      new Date('2024-06-01T00:00:00').toISOString(),
      new Date('2024-12-31T23:59:59').toISOString(),
      new Date('2024-03-15T08:05:00').toISOString(),
    ];
    for (const ts of timestamps) {
      expect(formatTime(ts)).toMatch(/^\d{2}:\d{2}$/);
    }
  });
});

describe('formatTimestamp', () => {
  it('retorna hora (HH:MM) para timestamps com menos de 24h', () => {
    const oneHourAgo = new Date(Date.now() - 1000 * 60 * 60).toISOString();
    const result = formatTimestamp(oneHourAgo);
    expect(result).toMatch(/^\d{2}:\d{2}$/);
  });

  it('retorna hora (HH:MM) para timestamp de 1 minuto atrás', () => {
    const oneMinuteAgo = new Date(Date.now() - 1000 * 60).toISOString();
    expect(formatTimestamp(oneMinuteAgo)).toMatch(/^\d{2}:\d{2}$/);
  });

  it('retorna "Ontem" para timestamps entre 24h e 48h atrás', () => {
    const thirtyHoursAgo = new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString();
    expect(formatTimestamp(thirtyHoursAgo)).toBe('Ontem');
  });

  it('retorna "Ontem" para exatamente 47h atrás', () => {
    const fortySevenHoursAgo = new Date(Date.now() - 1000 * 60 * 60 * 47).toISOString();
    expect(formatTimestamp(fortySevenHoursAgo)).toBe('Ontem');
  });

  it('retorna data no formato DD/MM para timestamps com mais de 48h', () => {
    const threeDaysAgo = new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString();
    expect(formatTimestamp(threeDaysAgo)).toMatch(/^\d{2}\/\d{2}$/);
  });

  it('retorna data no formato DD/MM para timestamps muito antigos', () => {
    const oneYearAgo = new Date(Date.now() - 1000 * 60 * 60 * 24 * 365).toISOString();
    expect(formatTimestamp(oneYearAgo)).toMatch(/^\d{2}\/\d{2}$/);
  });
});
