'use client';

import { useState } from 'react';
import { AnalyticsTab } from './AnalyticsTab';
import { CampaignsTab } from './CampaignsTab';
import { SettingsTab } from './SettingsTab';

type DashTab = 'analytics' | 'campaigns' | 'settings';

const TAB_LABELS: Record<DashTab, string> = {
  analytics: '📊 Dashboard',
  campaigns: '📣 Campanhas',
  settings: '⚙️ Configurações',
};

interface DashboardModalProps {
  open: boolean;
  onClose: () => void;
  initialTab?: DashTab;
}

export function DashboardModal({ open, onClose, initialTab = 'analytics' }: DashboardModalProps) {
  if (!open) return null;
  return <DashboardModalContent onClose={onClose} initialTab={initialTab} />;
}

function DashboardModalContent({
  onClose,
  initialTab,
}: {
  onClose: () => void;
  initialTab: DashTab;
}) {
  const [tab, setTab] = useState<DashTab>(initialTab);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex gap-1">
            {(Object.keys(TAB_LABELS) as DashTab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  tab === t ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {TAB_LABELS[t]}
              </button>
            ))}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'analytics' && <AnalyticsTab />}
          {tab === 'campaigns' && <CampaignsTab />}
          {tab === 'settings' && <SettingsTab />}
        </div>
      </div>
    </div>
  );
}
