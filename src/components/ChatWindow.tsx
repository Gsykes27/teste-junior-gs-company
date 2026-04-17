import { Contact, Message } from "@/types";
import { Status, StatusType } from "@/components/Status";
import getInitials from "@/utils/Initials";
import { formatTime } from "@/utils/formatTime";
import React, { useEffect, useMemo, useRef, useState } from "react";

type ChatWindowProps = {
  selectedContact: Contact | null;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
};

function Bubble({
  message,
  onResend,
}: {
  message: Message;
  onResend: (message: Message) => void;
}) {
  const isOutbound = message.direction === "outbound";
  return (
    <div className={isOutbound ? "flex justify-end" : "flex justify-start"}>
      <div
        className={[
          "max-w-[75%] rounded-2xl px-3 py-2 shadow-sm",
          isOutbound ? "bg-[#d9fdd3] rounded-tr-sm" : "bg-white rounded-tl-sm",
        ].join(" ")}
      >
        <div className="text-sm text-gray-800 whitespace-pre-wrap wrap-break-word">
          {message.content}
        </div>
        <div className="mt-1 flex items-center justify-end gap-2">
          {message.status === "failed" && (
            <button
              type="button"
              onClick={() => onResend(message)}
              className="text-[11px] text-red-600 hover:text-red-700 underline underline-offset-2"
              title="Falha ao enviar. Clique para reenviar."
            >
              Reenviar
            </button>
          )}
          <span className="text-[11px] text-gray-500">
            {formatTime(message.timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function ChatWindow({
  selectedContact,
  messages,
  setMessages,
}: ChatWindowProps) {
  const [loading, setLoading] = useState(false);
  const [messagesError, setMessagesError] = useState<string | null>(null);
  const [text, setText] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const initials = getInitials(selectedContact?.name);

  useEffect(() => {
    async function fetchMessagesByContact(contactId: string) {
      setLoading(true);
      setMessagesError(null);
      try {
        const response = await fetch(
          `/api/messages?contactId=${encodeURIComponent(contactId)}`,
        );
        if (!response.ok)
          throw new Error(`Falha ao buscar mensagens: ${response.status}`);
        const data: Message[] = await response.json();
        setMessages((prev) => {
          const prevSameContact = prev.filter((m) => m.contactId === contactId);
          const prevById = new Map(prevSameContact.map((m) => [m.id, m]));

          const merged = data.map((m) => {
            const existing = prevById.get(m.id);
            if (existing?.status === "read" && m.status !== "read") {
              return { ...m, status: "read" as const };
            }
            return m;
          });

          return [...prev.filter((m) => m.contactId !== contactId), ...merged];
        });
      } catch (e) {
        console.error("Erro ao buscar mensagens do contato:", e);
        setMessagesError("Falha ao carregar mensagens.");
      } finally {
        setLoading(false);
      }
    }

    if (!selectedContact?.id) {
      return;
    }

    fetchMessagesByContact(selectedContact.id);
  }, [selectedContact?.id, setMessages]);

  const contactMessages = useMemo(() => {
    if (!selectedContact?.id) return [];
    return messages.filter((m) => m.contactId === selectedContact.id);
  }, [messages, selectedContact?.id]);

  const sortedMessages = useMemo(() => {
    return [...contactMessages].sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    );
  }, [contactMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [sortedMessages.length, loading, selectedContact?.id]);

  async function handleSend() {
    const trimmed = text.trim();
    if (!trimmed || !selectedContact?.id) return;

    setText("");

    const optimisticId = `optimistic-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const optimisticMessage: Message = {
      id: optimisticId,
      contactId: selectedContact.id,
      content: trimmed,
      direction: "outbound",
      status: "sent",
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimisticMessage]);

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactId: selectedContact.id,
          content: trimmed,
        }),
      });

      if (!response.ok)
        throw new Error(`Falha ao enviar mensagem: ${response.status}`);
      const created: Message = await response.json();
      setMessages((prev) =>
        prev.map((m) => (m.id === optimisticId ? created : m)),
      );
    } catch (e) {
      console.error("Erro ao enviar mensagem:", e);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === optimisticId ? { ...m, status: "failed" } : m,
        ),
      );
    }
  }

  async function handleResend(message: Message) {
    if (!selectedContact?.id) return;
    if (message.direction !== "outbound" || message.status !== "failed") return;

    const optimisticId = `optimistic-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const optimisticMessage: Message = {
      ...message,
      id: optimisticId,
      status: "sent",
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [
      ...prev.filter((m) => m.id !== message.id),
      optimisticMessage,
    ]);

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactId: selectedContact.id,
          content: optimisticMessage.content,
        }),
      });

      if (!response.ok)
        throw new Error(`Falha ao reenviar mensagem: ${response.status}`);
      const created: Message = await response.json();
      setMessages((prev) =>
        prev.map((m) => (m.id === optimisticId ? created : m)),
      );
    } catch (e) {
      console.error("Erro ao reenviar mensagem:", e);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === optimisticId ? { ...m, status: "failed" } : m,
        ),
      );
    }
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
      {/* Background Pattern opcional estilo WhatsApp */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
        }}
      ></div>

      {/* Header */}
      <header className="h-16 border-b border-gray-200 bg-white flex items-center px-6 shadow-sm z-10">
        <div className="flex items-center gap-3">
          {selectedContact?.name ? (
            <div className="w-12 h-12 rounded-full bg-gray-200 shrink-0 flex items-center justify-center text-sm font-medium">
              {initials}
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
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
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          )}

          <div>
            <h3 className="font-semibold text-gray-800">
              {selectedContact ? selectedContact.name : "Selecione um contato"}
            </h3>
            <p className="text-xs text-gray-500">
              {selectedContact ? (
                <Status status={selectedContact.status as StatusType} />
              ) : (
                "Para começar o atendimento"
              )}
            </p>
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 p-6 overflow-y-auto relative z-0">
        {!selectedContact ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-2">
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
            <p className="font-medium text-lg">GS Company Chat</p>
            <p className="text-sm text-gray-400 max-w-xs text-center">
              Selecione uma conversa ao lado para visualizar o histórico e
              enviar mensagens.
            </p>
            <div className="text-xs bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full mt-4">
              Ambiente de Teste
            </div>
          </div>
        ) : messagesError ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-600 space-y-3">
            <div className="text-sm">{messagesError}</div>
            <button
              type="button"
              onClick={() => {
                if (!selectedContact?.id) return;
                setLoading(true);
                fetch(
                  `/api/messages?contactId=${encodeURIComponent(selectedContact.id)}`,
                )
                  .then((r) => {
                    if (!r.ok) throw new Error();
                    return r.json();
                  })
                  .then((data: Message[]) => {
                    setMessages((prev) => {
                      const contactId = selectedContact.id;
                      const prevSameContact = prev.filter(
                        (m) => m.contactId === contactId,
                      );
                      const prevById = new Map(
                        prevSameContact.map((m) => [m.id, m]),
                      );
                      const merged = data.map((m) => {
                        const existing = prevById.get(m.id);
                        if (
                          existing?.status === "read" &&
                          m.status !== "read"
                        ) {
                          return { ...m, status: "read" as const };
                        }
                        return m;
                      });
                      return [
                        ...prev.filter((m) => m.contactId !== contactId),
                        ...merged,
                      ];
                    });
                    setMessagesError(null);
                  })
                  .catch(() => setMessagesError("Falha ao carregar mensagens."))
                  .finally(() => setLoading(false));
              }}
              className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 text-sm"
            >
              Tentar novamente
            </button>
          </div>
        ) : loading ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            Carregando mensagens...
          </div>
        ) : (
          <div className="space-y-2">
            {sortedMessages.length === 0 ? (
              <div className="flex items-center justify-center h-[60vh] text-gray-500 text-sm">
                Nenhuma mensagem ainda.
              </div>
            ) : (
              sortedMessages.map((m) => (
                <Bubble key={m.id} message={m} onResend={handleResend} />
              ))
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <footer className="bg-white p-4 z-10">
        <div className="max-w-4xl mx-auto flex gap-4 items-end">
          <div className="flex-1 bg-white border border-gray-300 rounded-2xl flex items-center gap-2 px-4 py-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-shadow shadow-sm">
            <button className="text-gray-400 hover:text-gray-600">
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
              placeholder="Digite uma mensagem..."
              className="flex-1 py-2 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
              disabled={!selectedContact}
            />
            <button className="text-gray-400 hover:text-gray-600">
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
                  d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                />
              </svg>
            </button>
          </div>

          <button
            onClick={handleSend}
            disabled={!selectedContact || text.trim().length === 0}
            className="bg-blue-600 disabled:bg-blue-300 text-white p-3 rounded-full hover:bg-blue-700 disabled:hover:bg-blue-300 transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-md shrink-0"
          >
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
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </footer>
    </div>
  );
}
