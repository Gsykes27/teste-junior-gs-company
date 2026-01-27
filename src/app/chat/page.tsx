"use client";

import { ChatWindow } from "@/components/ChatWindow";
import { Sidebar } from "@/components/Sidebar";
import { useGetContacts } from "@/services/queries/useGetContacts";

export default function ChatPage() {
  const { data: contacts, isLoading, error } = useGetContacts();

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar contacts={contacts ?? []} isLoading={isLoading} error={error} />
      <ChatWindow />
    </div>
  );
}
