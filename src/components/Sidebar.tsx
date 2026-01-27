"use client";

import { useMemo, useState } from "react";

import { useRouter, useSearchParams } from "next/navigation";

import { useDebounce } from "@/hooks/useDebounce";

import { useGetUsers } from "@/services/queries/useGetUsers";
import { useTagsTypeContact } from "@/services/queries/useTagsTypeContact";

import { Contact } from "../types";

import Image from "next/image";

import { SidebarSkeleton } from "./skeletons/Sidebar";

interface ISidebarProps {
  contacts: Contact[];
  isLoading: boolean;
  error: Error | null;
}

type ViewMode = "chats" | "team";

export function Sidebar({ contacts, isLoading, error }: ISidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: tags } = useTagsTypeContact();
  const { data: team, isLoading: isLoadingTeam } = useGetUsers();
  const currentContactId = searchParams.get("contactId");

  const [viewMode, setViewMode] = useState<ViewMode>("chats");
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const filteredContacts = useMemo(() => {
    return contacts.filter(
      (contact) =>
        contact.name
          .toLowerCase()
          .includes(debouncedSearchTerm.toLowerCase()) ||
        contact.phoneNumber
          .toLowerCase()
          .includes(debouncedSearchTerm.toLowerCase()),
    );
  }, [contacts, debouncedSearchTerm]);

  const filteredTeam = useMemo(() => {
    return team?.filter(
      (user) =>
        user.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(debouncedSearchTerm.toLowerCase()),
    );
  }, [team, debouncedSearchTerm]);

  const handleContactClick = (contact: Contact) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("contactId", contact.id);
    router.push(`/chat?${params.toString()}`);
  };

  return (
    <aside className="w-80 h-full border-r border-gray-200 bg-white flex flex-col shadow-sm z-10">
      <div className="p-4 border-b border-gray-100 bg-gray-50 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">GS Company</h2>
          <div className="flex bg-gray-200/50 p-1 rounded-lg border border-gray-200 shadow-inner">
            <button
              onClick={() => setViewMode("chats")}
              className={`px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-tighter transition-all flex items-center gap-1.5 ${
                viewMode === "chats"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              Chats
              <span
                className={`px-1.5 rounded-full text-[8.5px] ${viewMode === "chats" ? "bg-blue-100 text-blue-600" : "bg-gray-200 text-gray-400"}`}
              >
                {contacts.length}
              </span>
            </button>
            <button
              onClick={() => setViewMode("team")}
              className={`px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-tighter transition-all flex items-center gap-1.5 ${
                viewMode === "team"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              Equipe
              <span className="flex gap-0.5">
                {(team?.filter((u) => u.isOnline).length || 0) > 0 && (
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                )}
              </span>
            </button>
          </div>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder={
              viewMode === "chats" ? "Buscar contato..." : "Buscar na equipe..."
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
          />
          <svg
            className="w-4 h-4 text-gray-400 absolute left-3 top-2.5"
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

      <div className="flex-1 overflow-y-auto custom-scrollbar bg-white">
        {viewMode === "chats" ? (
          isLoading ? (
            <SidebarSkeleton />
          ) : error ? (
            <div className="flex-1 flex items-center justify-center p-4">
              <p className="text-center text-sm text-red-500">
                Erro ao carregar contatos
              </p>
            </div>
          ) : (
            <div className="">
              {filteredContacts.length === 0 ? (
                <div className="flex-1 flex items-center justify-center p-8">
                  <p className="text-center text-gray-500 text-sm">
                    {searchTerm
                      ? "Nenhum contato corresponde à busca"
                      : "Nenhum contato encontrado"}
                  </p>
                </div>
              ) : (
                filteredContacts.map((contact) => (
                  <div
                    key={contact.id}
                    onClick={() => handleContactClick(contact)}
                    className={`p-3 hover:bg-gray-50 cursor-pointer transition-all flex gap-3 items-center group relative border-l-4 ${
                      currentContactId === contact.id
                        ? "bg-gray-50 border-blue-500 shadow-inner"
                        : "border-transparent hover:border-blue-300"
                    }`}
                  >
                    <div className="relative shrink-0">
                      <Image
                        src={contact.profilePicture}
                        alt={contact.name}
                        width={48}
                        height={48}
                        className="rounded-full object-cover border border-gray-100 shadow-sm"
                      />
                      {contact.status === "active" && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h3 className="text-[14px] font-bold text-gray-900 truncate pr-2">
                          {contact.name}
                        </h3>
                        {contact.lastMessage && (
                          <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap">
                            {new Date(
                              contact.lastMessage.timestamp,
                            ).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        )}
                      </div>

                      <div className="flex justify-between items-center">
                        <p className="text-[12px] text-gray-500 truncate leading-tight flex-1 mr-2 font-medium">
                          {contact.lastMessage?.content ||
                            "Inicie uma conversa"}
                        </p>

                        <div className="flex gap-1 shrink-0">
                          {contact.tags?.map((tagName) => {
                            const tagConfig = tags?.find(
                              (t) =>
                                t.name.toLowerCase() === tagName.toLowerCase(),
                            );
                            return (
                              <span
                                key={tagName}
                                className="px-1.5 py-0.5 text-[8px] font-black text-white rounded uppercase tracking-wider shadow-sm"
                                style={{
                                  backgroundColor:
                                    tagConfig?.color || "#94a3b8",
                                }}
                              >
                                {tagName}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )
        ) : (
          <div className="flex flex-col animate-in fade-in duration-300">
            {isLoadingTeam ? (
              <SidebarSkeleton />
            ) : (
              <div className="">
                {filteredTeam?.map((user) => (
                  <div
                    key={user.id}
                    className="p-3 hover:bg-gray-50 transition-all flex gap-3 items-center group relative border-l-4 border-transparent hover:border-blue-500 cursor-default"
                  >
                    <div className="relative shrink-0">
                      <Image
                        src={
                          user.avatar ||
                          `https://ui-avatars.com/api/?name=${user.name}`
                        }
                        alt={user.name}
                        width={48}
                        height={48}
                        className="rounded-full object-cover border border-gray-100 shadow-sm"
                      />
                      <div
                        className={`absolute bottom-0 right-0 w-3 h-3 border-2 border-white rounded-full shadow-sm ${
                          user.isOnline
                            ? "bg-green-500 animate-pulse"
                            : "bg-gray-300"
                        }`}
                      ></div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h3
                          className={`text-[14px] font-bold truncate pr-2 ${user.isOnline ? "text-gray-900" : "text-gray-400"}`}
                        >
                          {user.name}
                        </h3>
                        <span
                          className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded shadow-sm ${
                            user.role === "admin"
                              ? "bg-purple-100 text-purple-600"
                              : user.role === "supervisor"
                                ? "bg-blue-100 text-blue-600"
                                : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {user.role}
                        </span>
                      </div>

                      <p className="text-[12px] text-gray-400 font-medium truncate italic leading-tight">
                        {user.email}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="p-3 border-t border-gray-100 bg-gray-50 text-[10px] font-bold text-center text-gray-400 uppercase tracking-widest">
        GS Company CRM v1.0
      </div>
    </aside>
  );
}
