"use client";

import { useSettings } from "@/hooks";
import { Settings as SettingsIcon } from "lucide-react";
import { SettingsSkeleton } from "../Skeletons";
import { SettingsForm } from "./forms/SettingsForm";

export function SettingsCard() {
  const { settings, loading, error, saving, fetchSettings, updateSettings } =
    useSettings();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {loading && (
        <>
          <div className="flex items-center gap-2 mb-6">
            <SettingsIcon className="w-5 h-5 text-gray-600" />
            <h2 className="font-semibold text-gray-900">Configurações</h2>
          </div>
          <SettingsSkeleton />
        </>
      )}

      {error && (
        <div className="text-center py-4">
          <p className="text-sm text-red-500">{error}</p>
          <button
            onClick={fetchSettings}
            className="cursor-pointer text-sm text-blue-600 hover:underline mt-2"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && settings && (
        <SettingsForm
          settings={settings}
          saving={saving}
          onSave={updateSettings}
        />
      )}
    </div>
  );
}
