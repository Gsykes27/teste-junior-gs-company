'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import { ChatWindow } from '@/components/ChatWindow';
import { Sidebar } from '@/components/Sidebar';
import type { Contact, Message, MessageTemplate } from '@/types';

type UiMessage = Message & { isOptimistic?: boolean };

function toErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Erro inesperado';
}

async function fetchJson<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return (await response.json()) as T;
}

function upsertLastMessage(
  contacts: Contact[],
  contactId: string,
  lastMessage: NonNullable<Contact['lastMessage']>,
): Contact[] {
  const index = contacts.findIndex((c) => c.id === contactId);
  if (index < 0) return contacts;

  const updated: Contact = { ...contacts[index], lastMessage };

  if (index === 0) return [updated, ...contacts.slice(1)];
  return [updated, ...contacts.slice(0, index), ...contacts.slice(index + 1)];
}

export default function ChatPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoadingContacts, setIsLoadingContacts] = useState(true);
  const [contactsError, setContactsError] = useState<string | null>(null);

  const [selectedContactId, setSelectedContactId] = useState<string | null>(null);

  const [templates, setTemplates] = useState<MessageTemplate[]>([]);

  const [messagesByContactId, setMessagesByContactId] = useState<Record<string, UiMessage[]>>({});
  const [messagesLoadingByContactId, setMessagesLoadingByContactId] = useState<Record<string, boolean>>({});
  const [messagesErrorByContactId, setMessagesErrorByContactId] = useState<Record<string, string | null>>({});

  const selectedContact = useMemo(
    () => contacts.find((c) => c.id === selectedContactId) ?? null,
    [contacts, selectedContactId],
  );

  const selectedMessages = useMemo(() => {
    if (!selectedContactId) return [];
    return messagesByContactId[selectedContactId] ?? [];
  }, [messagesByContactId, selectedContactId]);

  const isLoadingMessages = useMemo(() => {
    if (!selectedContactId) return false;
    return messagesLoadingByContactId[selectedContactId] ?? false;
  }, [messagesLoadingByContactId, selectedContactId]);

  const messagesError = useMemo(() => {
    if (!selectedContactId) return null;
    return messagesErrorByContactId[selectedContactId] ?? null;
  }, [messagesErrorByContactId, selectedContactId]);

  const loadContacts = useCallback(async () => {
    setIsLoadingContacts(true);
    setContactsError(null);

    try {
      const data = await fetchJson<Contact[]>('/api/contacts');
      setContacts(data);
      setSelectedContactId((current) => current ?? (data[0]?.id ?? null));
    } catch (error) {
      setContactsError(toErrorMessage(error));
    } finally {
      setIsLoadingContacts(false);
    }
  }, []);

  const loadTemplates = useCallback(async () => {
    try {
      const data = await fetchJson<MessageTemplate[]>('/api/templates');
      setTemplates(data);
    } catch {
      setTemplates([]);
    }
  }, []);

  const loadMessages = useCallback(async (contactId: string) => {
    setMessagesLoadingByContactId((prev) => ({ ...prev, [contactId]: true }));
    setMessagesErrorByContactId((prev) => ({ ...prev, [contactId]: null }));

    try {
      const data = await fetchJson<Message[]>(
        `/api/messages?contactId=${encodeURIComponent(contactId)}`,
      );
      const sorted = [...data].sort(
        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
      );
      setMessagesByContactId((prev) => ({ ...prev, [contactId]: sorted }));
    } catch (error) {
      setMessagesErrorByContactId((prev) => ({ ...prev, [contactId]: toErrorMessage(error) }));
    } finally {
      setMessagesLoadingByContactId((prev) => ({ ...prev, [contactId]: false }));
    }
  }, []);

  useEffect(() => {
    void loadContacts();
    void loadTemplates();
  }, [loadContacts, loadTemplates]);

  useEffect(() => {
    if (!selectedContactId) return;
    if (messagesByContactId[selectedContactId]) return;
    void loadMessages(selectedContactId);
  }, [loadMessages, messagesByContactId, selectedContactId]);

  const handleSelectContact = (contactId: string) => {
    setSelectedContactId(contactId);
  };

  const handleSendMessage = useCallback(
    async (content: string) => {
      if (!selectedContactId) return;

      const contactId = selectedContactId;
      const optimisticId = `tmp_${Date.now()}_${Math.random().toString(16).slice(2)}`;
      const optimisticTimestamp = new Date().toISOString();

      const optimisticMessage: UiMessage = {
        id: optimisticId,
        contactId,
        content,
        direction: 'outbound',
        status: 'sent',
        timestamp: optimisticTimestamp,
        isOptimistic: true,
      };

      setMessagesByContactId((prev) => {
        const current = prev[contactId] ?? [];
        return { ...prev, [contactId]: [...current, optimisticMessage] };
      });

      setContacts((prev) =>
        upsertLastMessage(prev, contactId, { content, timestamp: optimisticTimestamp }),
      );

      try {
        const created = await fetchJson<Message>('/api/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contactId, content }),
        });

        setMessagesByContactId((prev) => {
          const current = prev[contactId] ?? [];
          return {
            ...prev,
            [contactId]: current.map((m) => (m.id === optimisticId ? created : m)),
          };
        });

        setContacts((prev) =>
          upsertLastMessage(prev, contactId, {
            content: created.content,
            timestamp: created.timestamp,
          }),
        );
      } catch {
        setMessagesByContactId((prev) => {
          const current = prev[contactId] ?? [];
          return {
            ...prev,
            [contactId]: current.map((m) =>
              m.id === optimisticId ? { ...m, status: 'failed', isOptimistic: false } : m,
            ),
          };
        });
      }
    },
    [selectedContactId],
  );

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        contacts={contacts}
        selectedContactId={selectedContactId}
        isLoading={isLoadingContacts}
        error={contactsError}
        onSelectContact={handleSelectContact}
        onRetry={loadContacts}
      />
      <ChatWindow
        key={selectedContactId ?? 'empty'}
        contact={selectedContact}
        messages={selectedMessages}
        isLoading={isLoadingMessages}
        error={messagesError}
        templates={templates}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}
