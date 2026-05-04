'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ChatWindow } from '@/components/ChatWindow';
import { DashboardModal } from '@/components/DashboardModal';
import { Contact } from '@/types';

export default function ChatPage() {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [dashOpen, setDashOpen] = useState(false);

  const [dashTab, setDashTab] = useState<'analytics' | 'campaigns' | 'settings'>('analytics');

  const openDash = (tab: 'analytics' | 'campaigns' | 'settings' = 'analytics') => {
    setDashTab(tab);
    setDashOpen(true);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        selectedContact={selectedContact}
        onSelectContact={setSelectedContact}
        onOpenDashboard={() => openDash('analytics')}
        onOpenCampaigns={() => openDash('campaigns')}
        onOpenSettings={() => openDash('settings')}
      />
      <ChatWindow contact={selectedContact} />
      <DashboardModal
        open={dashOpen}
        onClose={() => setDashOpen(false)}
        initialTab={dashTab}
      />
    </div>
  );
}