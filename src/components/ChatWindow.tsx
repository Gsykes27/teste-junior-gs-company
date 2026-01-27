"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

import { useSearchParams } from "next/navigation";

import { useSendMessage } from "@/services/mutations/useSendMessage";
import { useSendNote } from "@/services/mutations/useSendNote";
import { useGetContacts } from "@/services/queries/useGetContacts";
import { useGetMessages } from "@/services/queries/useGetMessages";
import { useGetNotes } from "@/services/queries/useGetNotes";
import { useTagsTypeContact } from "@/services/queries/useTagsTypeContact";

import { TypeMessages } from "@/app/chat/_components/TypeMessages";

import { Message, Note } from "@/types";

import Image from "next/image";

import { ChatMessageSkeleton } from "./skeletons/chatMessage";

type ChatMode = "chat" | "note";

export function ChatWindow() {
  const searchParams = useSearchParams();
  const contactId = searchParams.get("contactId");

  const { data: messages, isLoading: isLoadingMessages } =
    useGetMessages(contactId);
  const { data: notes, isLoading: isLoadingNotes } = useGetNotes(contactId);
  const { data: contacts } = useGetContacts();
  const { data: tags } = useTagsTypeContact();

  const { mutate: sendMessage, isPending: isSendingMessage } = useSendMessage();
  const { mutate: sendNote, isPending: isSendingNote } = useSendNote();

  const [messageText, setMessageText] = useState("");
  const [chatMode, setChatMode] = useState<ChatMode>("chat");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedContact = contacts?.find((c) => c.id === contactId);

  const combinedMessages = useMemo(() => {
    if (!messages && !notes) return [];
    const all = [...(messages || []), ...(notes || [])];
    return all.sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    );
  }, [messages, notes]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [combinedMessages]);

  const handleTemplateSelect = (content: string) => {
    setMessageText(content);
  };

  const handleSendMessage = () => {
    if (!messageText.trim() || !contactId) return;

    if (chatMode === "note") {
      sendNote({
        contactId,
        content: messageText.trim(),
      });
    } else {
      sendMessage({
        contactId,
        content: messageText.trim(),
      });
    }

    setMessageText("");
  };

  const [showTemplates, setShowTemplates] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!contactId) {
    return (
      <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
          }}
        ></div>
        <div className="flex-1 flex flex-col items-center justify-center p-6 relative z-10 text-gray-500 space-y-4">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-2 shadow-inner">
            <svg
              className="w-12 h-12 text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <div className="text-center">
            <p className="font-bold text-xl text-gray-800">
              Selecione uma conversa
            </p>
            <p className="text-sm text-gray-500 max-w-62.5 mt-2">
              Escolha um contato na barra lateral para começar a gerenciar seus
              leads e clientes.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const isLoading = isLoadingMessages || isLoadingNotes;
  const isPending = isSendingMessage || isSendingNote;

  const handleTypeInput = (type: ChatMode) => {
    setChatMode(type);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f0f2f5] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
        }}
      ></div>

      <header className="h-16 border-b border-gray-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-6 shadow-sm z-10">
        <div className="flex items-center gap-3">
          {selectedContact ? (
            <>
              <div className="relative">
                <Image
                  src={selectedContact.profilePicture}
                  alt={selectedContact.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover border-2 border-white shadow-sm"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 leading-tight flex items-center gap-2">
                  {selectedContact.name}
                  <div className="flex gap-1.5 ml-1">
                    {selectedContact.tags?.map((tagName) => {
                      const tagConfig = tags?.find(
                        (t) => t.name.toLowerCase() === tagName.toLowerCase(),
                      );
                      return (
                        <span
                          key={tagName}
                          className="px-2 py-0.5 text-[9px] font-black text-white rounded-md uppercase tracking-wider shadow-sm"
                          style={{
                            backgroundColor: tagConfig?.color || "#94a3b8",
                          }}
                        >
                          {tagName}
                        </span>
                      );
                    })}
                  </div>
                </h3>
                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">
                  {selectedContact.phoneNumber}
                </p>
              </div>
            </>
          ) : (
            <div className="animate-pulse flex gap-3 items-center">
              <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
              <div className="space-y-2">
                <div className="h-3 bg-gray-200 rounded w-24"></div>
                <div className="h-2 bg-gray-100 rounded w-16"></div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
              />
            </svg>
          </button>
        </div>
      </header>

      <div className="flex-1 p-6 overflow-y-auto relative z-0 flex flex-col space-y-4 custom-scrollbar bg-slate-50/50">
        {isLoading ? (
          <ChatMessageSkeleton />
        ) : (
          <>
            {combinedMessages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-300 space-y-3">
                <svg
                  className="w-16 h-16"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <div className="text-center">
                  <p className="text-sm font-bold uppercase tracking-widest">
                    Inicie a jornada
                  </p>
                  <p className="text-[11px] italic">
                    As mensagens enviadas aparecerão aqui
                  </p>
                </div>
              </div>
            ) : (
              combinedMessages.map((message) => (
                <TypeMessages
                  key={message.id}
                  message={message as Message | Note}
                />
              ))
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      <footer className="bg-white border-t border-gray-100 p-4 z-10 ">
        <div className="max-w-4xl mx-auto flex flex-col gap-3">
          {chatMode === "note" && (
            <div className="flex items-center gap-2 px-3 py-1 bg-yellow-400 text-yellow-900 text-[9px] font-black rounded-lg w-fit animate-bounce shadow-sm uppercase tracking-tighter">
              Anotação Interna
            </div>
          )}

          <div className="flex gap-3 items-end">
            <div
              className={`flex-1 flex flex-col bg-gray-50 rounded-2xl border overflow-hidden transition-all duration-300 ${
                chatMode === "note"
                  ? "border-yellow-400/50 shadow-[0_0_15px_rgba(250,204,21,0.1)]"
                  : "border-gray-200 focus-within:border-blue-500 focus-within:shadow-[0_0_15px_rgba(37,99,235,0.05)]"
              }`}
            >
              <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-100 bg-gray-50/50">
                <button
                  onClick={() => setShowTemplates(!showTemplates)}
                  className={`p-1.5 rounded-lg transition-all flex items-center gap-1.5 ${showTemplates ? "bg-blue-600 text-white shadow-md" : "text-gray-400 hover:bg-gray-200"}`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
                    />
                  </svg>
                  <span className="text-[10px] font-black uppercase tracking-tight">
                    Templates
                  </span>
                </button>

                <div className="h-4 w-px bg-gray-200 mx-1"></div>

                {chatMode === "chat" ? (
                  <button
                    onClick={() => handleTypeInput("note")}
                    className="p-1.5 rounded-lg transition-all flex items-center gap-1.5 text-blue-600 bg-blue-50 ring-1 ring-blue-100"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                    <span className="text-[10px] font-black uppercase tracking-tight">
                      Chat Ativo
                    </span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleTypeInput("chat")}
                    className="p-1.5 rounded-lg transition-all flex items-center gap-1.5 text-yellow-700 bg-yellow-400/20 ring-1 ring-yellow-400/30"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                    <span className="text-[10px] font-black uppercase tracking-tight">
                      Nota Ativa
                    </span>
                  </button>
                )}
              </div>

              {showTemplates && (
                <div className="p-3 grid grid-cols-2 gap-2 bg-white border-b border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200">
                  <button
                    onClick={() => {
                      handleTemplateSelect("Olá! Como posso ajudar você hoje?");
                      setShowTemplates(false);
                    }}
                    className="text-left p-2 rounded-lg border border-gray-100 hover:border-blue-300 hover:bg-blue-50 transition-all"
                  >
                    <p className="text-[10px] font-bold text-gray-800">
                      Boas-vindas
                    </p>
                    <p className="text-[9px] text-gray-500 truncate">
                      Olá! Como posso ajudar você hoje?
                    </p>
                  </button>
                  <button
                    onClick={() => {
                      handleTemplateSelect(
                        "No momento não estamos disponíveis. Retornaremos em breve.",
                      );
                      setShowTemplates(false);
                    }}
                    className="text-left p-2 rounded-lg border border-gray-100 hover:border-blue-300 hover:bg-blue-50 transition-all"
                  >
                    <p className="text-[10px] font-bold text-gray-800">
                      Ausência
                    </p>
                    <p className="text-[9px] text-gray-500 truncate">
                      No momento não estamos disponíveis...
                    </p>
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2 px-4 py-2">
                <button className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-200 transition-colors">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </button>
                <input
                  type="text"
                  placeholder={
                    chatMode === "note"
                      ? "Adicionar uma nota interna..."
                      : "Digite sua mensagem..."
                  }
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 py-3 bg-transparent focus:outline-none text-[14px] text-gray-700 placeholder-gray-400 font-medium"
                />
                <div className="flex items-center gap-1">
                  <button className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-200 transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={handleSendMessage}
              disabled={!messageText.trim() || isPending}
              className={`p-4 rounded-2xl transition-all shadow-xl shrink-0 disabled:opacity-50 disabled:grayscale flex items-center justify-center group active:scale-95 ${
                chatMode === "note"
                  ? "bg-yellow-400 hover:bg-yellow-500 text-yellow-900 shadow-yellow-200"
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200"
              }`}
            >
              {isPending ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <svg
                  className="w-6 h-6 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
