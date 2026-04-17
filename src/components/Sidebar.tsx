"use client";
import { Contact, Message, Tag } from "@/types";
import React, { useEffect, useState } from "react";
import ContactCard from "./ContactCard";
import { FilterBar } from "./FilterBar";
import { hasUnread } from "@/utils/unread";

type SidebarProps = {
  selectedContactId: string | null;
  onSelectContact: (contact: Contact) => void;
  messages: Message[];
};

export function Sidebar({
  selectedContactId,
  onSelectContact,
  messages,
}: SidebarProps) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [contactsError, setContactsError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [selectedTagId, setSelectedTagId] = useState("");

  useEffect(() => {
    fetchContacts();
    fetchTags();
  }, []);

  async function fetchContacts() {
    setContactsError(null);
    try {
      const response = await fetch("/api/contacts");
      if (!response.ok)
        throw new Error(`Falha ao buscar contatos: ${response.status}`);
      const data: Contact[] = await response.json();
      setContacts(data);
    } catch (error) {
      console.error("Erro ao buscar contatos:", error);
      setContactsError("Falha ao carregar contatos.");
    } finally {
      setLoading(false);
    }
  }

  async function fetchTags() {
    try {
      const response = await fetch("/api/tags");
      if (!response.ok)
        throw new Error(`Falha ao buscar tags: ${response.status}`);
      const data: Tag[] = await response.json();
      setTags(data);
    } catch (error) {
      console.error("Erro ao buscar tags:", error);
    }
  }

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredContacts = contacts.filter((c) => {
    const matchesName =
      normalizedSearch.length === 0
        ? true
        : (c.name ?? "").toLowerCase().includes(normalizedSearch);

    const matchesOnline = onlineOnly ? c.status === "active" : true;
    const matchesUnread = unreadOnly ? hasUnread(messages, c.id) : true;
    const matchesTag =
      selectedTagId.length > 0
        ? c.tags?.some((t) => t.id === selectedTagId)
        : true;

    return matchesName && matchesOnline && matchesUnread && matchesTag;
  });

  return (
    <aside className="w-80 h-full border-r border-gray-200 bg-white flex flex-col shadow-sm z-10">
      {/* Header da Sidebar */}
      <div className="p-4 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Conversas</h2>
          <span className="text-xs font-medium bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
            3 ativas
          </span>
        </div>

        <FilterBar
          value={searchTerm}
          onChange={setSearchTerm}
          onlineOnly={onlineOnly}
          onToggleOnlineOnly={() => setOnlineOnly((v) => !v)}
          unreadOnly={unreadOnly}
          onToggleUnreadOnly={() => setUnreadOnly((v) => !v)}
          tags={tags}
          selectedTagId={selectedTagId}
          onChangeSelectedTagId={setSelectedTagId}
          placeholder="Buscar contato..."
        />
      </div>

      {/* Lista de Contatos */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {contactsError && (
          <div className="p-3 border-b border-gray-100 bg-red-50 text-red-700 text-xs flex items-center justify-between gap-3">
            <span>{contactsError}</span>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                fetchContacts();
              }}
              className="px-2 py-1 rounded bg-white border border-red-200 hover:bg-red-100 transition-colors"
            >
              Tentar novamente
            </button>
          </div>
        )}
        {loading ? (
          <div className="divide-y divide-gray-50">
            <div className="p-8 text-center">
              <p className="text-sm text-gray-500">
                {loading
                  ? "Carregando contatos..."
                  : `Contatos carregados: ${contacts.length}`}
              </p>
            </div>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="p-4 hover:bg-gray-50 cursor-pointer transition-colors flex gap-3 items-center group"
              >
                <div className="w-10 h-10 rounded-full bg-gray-200 shrink-0 animate-pulse" />
                <div className="flex-1 min-w-0">
                  <div className="h-4 bg-gray-200 rounded w-24 mb-2 animate-pulse" />
                  <div className="h-3 bg-gray-100 rounded w-32 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {filteredContacts.length === 0 ? (
              <div className="p-8 text-center text-sm text-gray-500">
                Nenhum contato encontrado.
              </div>
            ) : (
              filteredContacts.map((contact) => (
                <div
                  key={contact.id}
                  onClick={() => onSelectContact(contact)}
                  className={
                    selectedContactId === contact.id
                      ? "bg-blue-50/60"
                      : undefined
                  }
                >
                  <ContactCard contact={contact} messages={messages} />
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Footer da Sidebar (Opcional) */}
      <div className="p-3 border-t border-gray-100 bg-gray-50 text-xs text-center text-gray-400">
        GS Company CRM v1.0 RK
      </div>
    </aside>
  );
}
