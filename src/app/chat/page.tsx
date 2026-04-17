"use client";
import { ChatWindow } from "@/components/ChatWindow";
import { Sidebar } from "@/components/Sidebar";
import { Contact, Message } from "@/types";
import React, { useEffect, useState } from "react";

export default function ChatPage() {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    async function fetchAllMessages() {
      try {
        const res = await fetch("/api/messages");
        if (!res.ok)
          throw new Error(`Falha ao buscar mensagens: ${res.status}`);
        const data: Message[] = await res.json();
        setMessages(data);
      } catch (e) {
        console.error("Erro ao buscar mensagens:", e);
      }
    }
    fetchAllMessages();
  }, []);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        selectedContactId={selectedContact?.id ?? null}
        onSelectContact={(contact) => {
          setSelectedContact(contact);
          fetch("/api/messages", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contactId: contact.id }),
          }).catch((e) => {
            console.error("Erro ao selecionar contato", e);
          });
          setMessages((prev) =>
            prev.map((m) =>
              m.contactId === contact.id &&
              m.direction === "inbound" &&
              m.status !== "read"
                ? { ...m, status: "read" }
                : m,
            ),
          );
        }}
        messages={messages}
      />
      <ChatWindow
        selectedContact={selectedContact}
        messages={messages}
        setMessages={setMessages}
      />
    </div>
  );
}
