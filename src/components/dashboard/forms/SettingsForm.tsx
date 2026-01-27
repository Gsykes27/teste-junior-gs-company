"use client";

import { Settings } from "@/types";
import { Save, SettingsIcon } from "lucide-react";
import { useMemo, useState } from "react";

const DAYS_OF_WEEK = [
  { value: 0, label: "Dom" },
  { value: 1, label: "Seg" },
  { value: 2, label: "Ter" },
  { value: 3, label: "Qua" },
  { value: 4, label: "Qui" },
  { value: 5, label: "Sex" },
  { value: 6, label: "Sáb" },
];

interface SettingsFormProps {
  settings: Settings;
  saving: boolean;
  onSave: (updates: Partial<Settings>) => void;
}

export function SettingsForm({ settings, saving, onSave }: SettingsFormProps) {
  const [localStart, setLocalStart] = useState(settings.businessHours.start);
  const [localEnd, setLocalEnd] = useState(settings.businessHours.end);
  const [localDays, setLocalDays] = useState(settings.businessHours.days);
  const [localAutoReplyEnabled, setLocalAutoReplyEnabled] = useState(
    settings.autoReply.enabled,
  );
  const [localAutoReplyMessage, setLocalAutoReplyMessage] = useState(
    settings.autoReply.message,
  );

  const hasChanges = useMemo(() => {
    return (
      localStart !== settings.businessHours.start ||
      localEnd !== settings.businessHours.end ||
      JSON.stringify(localDays) !==
        JSON.stringify(settings.businessHours.days) ||
      localAutoReplyEnabled !== settings.autoReply.enabled ||
      localAutoReplyMessage !== settings.autoReply.message
    );
  }, [
    settings,
    localStart,
    localEnd,
    localDays,
    localAutoReplyEnabled,
    localAutoReplyMessage,
  ]);

  const toggleDay = (day: number) => {
    setLocalDays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day].sort(),
    );
  };

  const handleSave = () => {
    onSave({
      businessHours: {
        start: localStart,
        end: localEnd,
        days: localDays,
      },
      autoReply: {
        enabled: localAutoReplyEnabled,
        message: localAutoReplyMessage,
      },
    });
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SettingsIcon className="w-5 h-5 text-gray-600" />
          <h2 className="font-semibold text-gray-900">Configurações</h2>
        </div>
        {hasChanges && (
          <button
            onClick={handleSave}
            disabled={saving}
            className="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            <Save className="w-4 h-4" />
            {saving ? "Salvando..." : "Salvar"}
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Horário de Funcionamento
          </label>
          <div className="flex items-center gap-3">
            <input
              type="time"
              value={localStart}
              onChange={(e) => setLocalStart(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-500">até</span>
            <input
              type="time"
              value={localEnd}
              onChange={(e) => setLocalEnd(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Dias de Atendimento
          </label>
          <div className="flex gap-2">
            {DAYS_OF_WEEK.map((day) => (
              <button
                key={day.value}
                onClick={() => toggleDay(day.value)}
                className={`cursor-pointer w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                  localDays.includes(day.value)
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {day.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">
              Resposta Automática
            </label>
            <button
              onClick={() => setLocalAutoReplyEnabled(!localAutoReplyEnabled)}
              className={`cursor-pointer relative w-11 h-6 rounded-full transition-colors ${
                localAutoReplyEnabled ? "bg-blue-600" : "bg-gray-200"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  localAutoReplyEnabled ? "translate-x-5" : ""
                }`}
              />
            </button>
          </div>
          {localAutoReplyEnabled && (
            <textarea
              value={localAutoReplyMessage}
              onChange={(e) => setLocalAutoReplyMessage(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Mensagem automática..."
            />
          )}
        </div>
      </div>
    </>
  );
}
