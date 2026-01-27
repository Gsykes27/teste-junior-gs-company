'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ChatWindow } from '@/components/ChatWindow';
import { Contact } from '@/types';

export default function ChatPage() {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        onSelectContact={setSelectedContact} 
        selectedContactId={selectedContact?.id}
        onBackToDashboard={() => setSelectedContact(null)}
      />
      <ChatWindow contact={selectedContact} />
    </div>
  );
}