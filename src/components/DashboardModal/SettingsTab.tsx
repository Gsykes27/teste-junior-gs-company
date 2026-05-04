'use client';

import { useState } from 'react';
import { useSettings, useUpdateSettings } from '@/hooks/useApi';
import { Settings } from '@/types';

const DAY_LABELS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function SettingsTab() {
  const { data: settings, isLoading } = useSettings();
  const { mutate: updateSettings, isPending: saving } = useUpdateSettings();
  const [form, setForm] = useState<Partial<Settings>>({});
  const [saved, setSaved] = useState(false);

  const current: Settings = {
    companyName: settings?.companyName ?? '',
    businessHours: {
      start: settings?.businessHours?.start ?? '08:00',
      end: settings?.businessHours?.end ?? '18:00',
      days: settings?.businessHours?.days ?? [1, 2, 3, 4, 5],
      ...(form.businessHours ?? {}),
    },
    autoReply: {
      enabled: settings?.autoReply?.enabled ?? false,
      message: settings?.autoReply?.message ?? '',
      ...(form.autoReply ?? {}),
    },
    ...(form.companyName !== undefined ? { companyName: form.companyName } : {}),
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  const handleSave = () => {
    if (Object.keys(form).length === 0) return;
    updateSettings(form, {
      onSuccess: () => {
        setSaved(true);
        setForm({});
        setTimeout(() => setSaved(false), 2500);
      },
    });
  };

  const toggleDay = (i: number) => {
    const currentDays = current.businessHours.days;
    const newDays = currentDays.includes(i)
      ? currentDays.filter((d) => d !== i)
      : [...currentDays, i].sort((a, b) => a - b);
    setForm((f) => ({ ...f, businessHours: { ...current.businessHours, days: newDays } }));
  };

  const isDirty = Object.keys(form).length > 0;

  return (
    <div className="space-y-6 max-w-lg">
      <div>
        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
          Nome da Empresa
        </label>
        <input
          type="text"
          value={current.companyName}
          onChange={(e) => setForm((f) => ({ ...f, companyName: e.target.value }))}
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
        />
      </div>

      <div>
        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
          Horário de Atendimento
        </label>
        <div className="flex gap-3 items-center mb-3">
          <input
            type="time"
            value={current.businessHours.start}
            onChange={(e) =>
              setForm((f) => ({ ...f, businessHours: { ...current.businessHours, start: e.target.value } }))
            }
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-gray-400 text-sm">até</span>
          <input
            type="time"
            value={current.businessHours.end}
            onChange={(e) =>
              setForm((f) => ({ ...f, businessHours: { ...current.businessHours, end: e.target.value } }))
            }
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {DAY_LABELS.map((d, i) => {
            const active = current.businessHours.days.includes(i);
            return (
              <button
                key={i}
                onClick={() => toggleDay(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active ? 'bg-blue-600 text-white shadow-sm' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Resposta Automática
          </label>
          <button
            onClick={() =>
              setForm((f) => ({
                ...f,
                autoReply: { ...current.autoReply, enabled: !current.autoReply.enabled },
              }))
            }
            className={`relative w-11 h-6 rounded-full transition-colors ${
              current.autoReply.enabled ? 'bg-blue-500' : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                current.autoReply.enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
        <textarea
          value={current.autoReply.message}
          onChange={(e) =>
            setForm((f) => ({ ...f, autoReply: { ...current.autoReply, message: e.target.value } }))
          }
          disabled={!current.autoReply.enabled}
          rows={3}
          placeholder="Mensagem de resposta automática..."
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none disabled:opacity-40 disabled:bg-gray-50 transition-all"
        />
      </div>

      <button
        onClick={handleSave}
        disabled={saving || !isDirty}
        className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
          saved
            ? 'bg-green-500 text-white'
            : isDirty
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
      >
        {saved ? '✓ Configurações salvas!' : saving ? 'Salvando...' : 'Salvar Configurações'}
      </button>
    </div>
  );
}
