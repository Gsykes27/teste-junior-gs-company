"use client";

import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from "react";
import { useChat } from "@/contexts";
import { MessageCircleMore, Send, StickyNote } from "lucide-react";
import Image from "next/image";
import { MessageTemplate } from "@/types";
import { TagsManager } from "./TagsManager";
import { MessageSkeleton } from "../Skeletons";
import { ActionError } from "../ActionError";
import { MessageBubble } from "./MessageBubble";
import { TemplatesPopover } from "./TemplatesPopover";
import { Spinner } from "../Spinner";
import { NotesPanel } from "./NotesPanel";

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-2">
        <MessageCircleMore className="w-12 h-12 text-gray-300" />
      </div>
      <p className="font-medium text-lg">GS Company Chat</p>
      <p className="text-sm text-gray-400 max-w-xs text-center">
        Selecione uma conversa ao lado para visualizar o histórico e enviar
        mensagens.
      </p>
    </div>
  );
}

export function ChatWindow() {
  const {
    selectedContact,
    messages,
    messagesLoading,
    messagesError,
    sendMessage,
    sendingMessage,
    fetchMessages,
    updateContactTags,
  } = useChat();

  const [inputValue, setInputValue] = useState("");
  const [notesOpenForContact, setNotesOpenForContact] = useState<string | null>(
    null,
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const notesOpen = notesOpenForContact === selectedContact?.id;

  const toggleNotes = () => {
    if (notesOpen) {
      setNotesOpenForContact(null);
    } else if (selectedContact) {
      setNotesOpenForContact(selectedContact.id);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (selectedContact) {
      inputRef.current?.focus();
    }
  }, [selectedContact]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || sendingMessage) return;

    const message = inputValue;
    setInputValue("");
    await sendMessage(message);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  };

  const handleTemplateSelect = (template: MessageTemplate) => {
    setInputValue(template.content);
    inputRef.current?.focus();
  };

  const viewState = (() => {
    if (messagesLoading) return "loading";
    if (messagesError) return "error";
    if (messages.length === 0) return "empty";
    return "list";
  })();

  if (!selectedContact) {
    return (
      <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
          }}
        />
        <div className="flex-1 relative z-0">
          <EmptyState />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex h-full">
      <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
          }}
        />

        <header className="h-16 border-b border-gray-200 bg-white flex items-center px-6 shadow-sm z-10">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative">
              <Image
                src={selectedContact.profilePicture}
                alt={selectedContact.name}
                className="rounded-full object-cover"
                width={40}
                height={40}
              />

              {selectedContact.status === "active" && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">
                {selectedContact.name}
              </h3>
              <p className="text-xs text-gray-500">
                {selectedContact.phoneNumber}
              </p>
            </div>
          </div>

          {selectedContact.tags.length > 0 && (
            <div className="flex gap-1.5 mr-2">
              {selectedContact.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-1">
            <TagsManager
              currentTags={selectedContact.tags}
              onTagsChange={updateContactTags}
            />
            <button
              onClick={toggleNotes}
              className={`cursor-pointer p-2 rounded-full transition-colors ${
                notesOpen
                  ? "bg-yellow-100 text-yellow-600"
                  : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              }`}
              title="Notas internas"
            >
              <StickyNote className="w-5 h-5" />
            </button>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-y-auto relative z-0">
          {viewState === "loading" && <MessageSkeleton />}

          {viewState === "error" && (
            <ActionError
              message={messagesError}
              onRetry={() => fetchMessages(selectedContact.id)}
            />
          )}

          {viewState === "empty" && (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MessageCircleMore className="w-6 h-6 text-gray-300" />
                </div>
                <p className="text-sm text-gray-500">
                  Nenhuma mensagem ainda. Inicie a conversa!
                </p>
              </div>
            </div>
          )}

          {viewState === "list" && (
            <div>
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <footer className="bg-white p-4 z-10">
          <form
            onSubmit={handleSubmit}
            className="max-w-4xl mx-auto flex gap-4 items-end"
          >
            <TemplatesPopover onSelect={handleTemplateSelect} />

            <div className="flex-1 bg-white border border-gray-300 rounded-2xl flex items-center gap-2 px-4 py-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-shadow shadow-sm">
              <input
                ref={inputRef}
                type="text"
                placeholder="Digite uma mensagem..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={sendingMessage}
                className="flex-1 py-2 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={!inputValue.trim() || sendingMessage}
              className="cursor-pointer bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-all transform hover:scale-105 shadow-md shrink-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {sendingMessage ? <Spinner /> : <Send />}
            </button>
          </form>
        </footer>
      </div>

      <NotesPanel
        contactId={selectedContact.id}
        isOpen={notesOpen}
        onClose={() => setNotesOpenForContact(null)}
      />
    </div>
  );
}
