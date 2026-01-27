"use client";

import { useChat } from "@/contexts";
import { Search, Users, X, LayoutDashboard, Megaphone } from "lucide-react";
import Link from "next/link";
import { ContactSkeleton } from "../Skeletons";
import { ActionError } from "../ActionError";
import { ContactItem } from "./ContacItem";

export function Sidebar() {
  const {
    filteredContacts,
    contactsLoading,
    contactsError,
    selectedContact,
    selectContact,
    searchQuery,
    setSearchQuery,
    fetchContacts,
  } = useChat();

  const activeCount = filteredContacts.filter(
    (c) => c.status === "active",
  ).length;

  const viewState = (() => {
    if (contactsLoading) return "loading";
    if (contactsError) return "error";
    if (filteredContacts.length === 0) return "empty";
    return "list";
  })();

  return (
    <aside className="w-80 h-full border-r border-gray-200 bg-white flex flex-col shadow-sm z-10">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Conversas</h2>
          <span className="text-xs font-medium bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
            {activeCount} {activeCount === 1 ? "ativa" : "ativas"}
          </span>
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar contato..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />

          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />

          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="cursor-pointer absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Contact List */}
      <div className="flex-1 overflow-y-auto">
        {viewState === "loading" && (
          <div className="divide-y divide-gray-50">
            {[1, 2, 3, 4].map((i) => (
              <ContactSkeleton key={i} />
            ))}
          </div>
        )}

        {viewState === "error" && (
          <ActionError message={contactsError} onRetry={fetchContacts} />
        )}

        {viewState === "empty" && (
          <div className="p-6 text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-sm text-gray-500">
              {searchQuery
                ? "Nenhum contato encontrado"
                : "Nenhum contato disponível"}
            </p>
          </div>
        )}

        {viewState === "list" && (
          <div className="divide-y divide-gray-50">
            {filteredContacts.map((contact) => (
              <ContactItem
                key={contact.id}
                contact={contact}
                isSelected={selectedContact?.id === contact.id}
                onClick={() => selectContact(contact)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-3 border-t border-gray-100 bg-gray-50 space-y-1">
        <Link
          href="/campaigns"
          className="flex items-center justify-center gap-2 w-full px-3 py-2 text-sm text-gray-600 hover:text-purple-600 rounded-lg transition-colors"
        >
          <Megaphone className="w-4 h-4" />
          <span>Campanhas</span>
        </Link>

        <div className="h-px w-4/5 bg-gray-400 mx-auto"></div>

        <Link
          href="/dashboard"
          className="flex items-center justify-center gap-2 w-full px-3 py-2 text-sm text-gray-600 hover:text-blue-600 rounded-lg transition-colors"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Gestão & Dashboard</span>
        </Link>
      </div>
    </aside>
  );
}
