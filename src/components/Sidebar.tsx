'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';

import type { Contact } from '@/types';

type SidebarProps = {
  contacts: Contact[];
  selectedContactId: string | null;
  isLoading: boolean;
  error: string | null;
  onSelectContact: (contactId: string) => void;
  onRetry?: () => void;
};

function normalizeQuery(value: string): string {
  return value.trim().toLowerCase();
}

function formatListTimestamp(isoTimestamp: string): string {
  const timestamp = new Date(isoTimestamp);
  const now = new Date();

  const isSameDay =
    timestamp.getFullYear() === now.getFullYear() &&
    timestamp.getMonth() === now.getMonth() &&
    timestamp.getDate() === now.getDate();

  return isSameDay
    ? timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : timestamp.toLocaleDateString([], { day: '2-digit', month: '2-digit' });
}

function ContactRow({
  contact,
  isSelected,
  onSelect,
}: {
  contact: Contact;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const lastMessageContent = contact.lastMessage?.content ?? 'Sem mensagens';
  const lastMessageTime = contact.lastMessage?.timestamp
    ? formatListTimestamp(contact.lastMessage.timestamp)
    : null;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={[
        'w-full text-left p-4 cursor-pointer transition-colors flex gap-3 items-center group',
        isSelected ? 'bg-blue-50' : 'hover:bg-gray-50',
      ].join(' ')}
    >
      <Image
        src={contact.profilePicture}
        alt={contact.name}
        width={40}
        height={40}
        className="w-10 h-10 rounded-full flex-shrink-0 object-cover"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="font-semibold text-sm text-gray-900 truncate">{contact.name}</p>
          {lastMessageTime ? (
            <span className="text-[11px] text-gray-400 flex-shrink-0">{lastMessageTime}</span>
          ) : null}
        </div>

        <p className="text-xs text-gray-500 truncate">{lastMessageContent}</p>

        {contact.tags.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {contact.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </button>
  );
}

function SidebarSkeleton() {
  const skeletonKeys = ['s1', 's2', 's3', 's4', 's5', 's6'];
  return (
    <div className="divide-y divide-gray-50">
      {skeletonKeys.map((key) => (
        <div key={key} className="p-4 flex gap-3 items-center">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 animate-pulse" />
          <div className="flex-1 min-w-0">
            <div className="h-4 bg-gray-200 rounded w-36 mb-2 animate-pulse" />
            <div className="h-3 bg-gray-100 rounded w-48 animate-pulse" />
          </div>
        </div>
      ))}
      <div className="p-8 text-center">
        <p className="text-sm text-gray-500">Carregando contatos...</p>
      </div>
    </div>
  );
}

export function Sidebar({
  contacts,
  selectedContactId,
  isLoading,
  error,
  onSelectContact,
  onRetry,
}: SidebarProps) {
  const [query, setQuery] = useState('');

  const filteredContacts = useMemo(() => {
    const normalized = normalizeQuery(query);
    if (!normalized) return contacts;

    return contacts.filter((contact) => contact.name.toLowerCase().includes(normalized));
  }, [contacts, query]);

  const activeCount = useMemo(
    () => contacts.filter((c) => c.status === 'active').length,
    [contacts],
  );

  return (
    <aside className="w-80 h-full border-r border-gray-200 bg-white flex flex-col shadow-sm z-10">
      <div className="p-4 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Conversas</h2>
          <span className="text-xs font-medium bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
            {activeCount} ativas
          </span>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Buscar contato..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <svg
            className="w-4 h-4 text-gray-400 absolute left-3 top-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {isLoading ? (
          <SidebarSkeleton />
        ) : error ? (
          <div className="p-6 text-center">
            <p className="text-sm text-red-600 font-medium">Falha ao carregar contatos</p>
            <p className="text-xs text-gray-500 mt-1">{error}</p>
            {onRetry ? (
              <button
                type="button"
                className="mt-4 text-xs font-semibold bg-gray-900 text-white px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                onClick={onRetry}
              >
                Tentar novamente
              </button>
            ) : null}
          </div>
        ) : filteredContacts.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500">Nenhum contato encontrado.</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {filteredContacts.map((contact) => (
              <ContactRow
                key={contact.id}
                contact={contact}
                isSelected={contact.id === selectedContactId}
                onSelect={() => onSelectContact(contact.id)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-3 border-t border-gray-100 bg-gray-50 text-xs text-center text-gray-400">
        GS Company CRM v1.0
      </div>
    </aside>
  );
}
