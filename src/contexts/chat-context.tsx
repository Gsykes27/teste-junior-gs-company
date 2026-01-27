"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from "react";
import { apiClient } from "@/services";
import { Contact, Message } from "@/types";

interface ChatContextData {
  contacts: Contact[];
  contactsLoading: boolean;
  contactsError: string | null;
  fetchContacts: () => Promise<void>;

  selectedContact: Contact | null;
  selectContact: (contact: Contact | null) => void;
  updateContactTags: (tags: string[]) => void;

  messages: Message[];
  messagesLoading: boolean;
  messagesError: string | null;
  fetchMessages: (contactId: string) => Promise<void>;

  sendMessage: (content: string) => Promise<void>;
  sendingMessage: boolean;

  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredContacts: Contact[];
}

const ChatContext = createContext<ChatContextData | undefined>(undefined);

interface ChatProviderProps {
  children: ReactNode;
}

export function ChatProvider({ children }: ChatProviderProps) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactsLoading, setContactsLoading] = useState(true);
  const [contactsError, setContactsError] = useState<string | null>(null);

  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messagesError, setMessagesError] = useState<string | null>(null);

  const [sendingMessage, setSendingMessage] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const fetchContacts = useCallback(async () => {
    setContactsLoading(true);
    setContactsError(null);

    const response = await apiClient.get<Contact[]>("/api/contacts");

    if (response.success) {
      setContacts(response.data);
    } else {
      setContactsError(response.errorMessage);
    }

    setContactsLoading(false);
  }, []);

  const fetchMessages = useCallback(async (contactId: string) => {
    setMessagesLoading(true);
    setMessagesError(null);

    const response = await apiClient.get<Message[]>(
      `/api/messages?contactId=${contactId}`,
    );

    if (response.success) {
      setMessages(response.data);
    } else {
      setMessagesError(response.errorMessage);
    }

    setMessagesLoading(false);
  }, []);

  const selectContact = useCallback(
    (contact: Contact | null) => {
      setSelectedContact(contact);
      setMessages([]);

      if (contact) {
        fetchMessages(contact.id);
      }
    },
    [fetchMessages],
  );

  const sendMessage = useCallback(
    async (content: string) => {
      if (!selectedContact || !content.trim()) return;

      setSendingMessage(true);

      const optimisticMessage: Message = {
        id: `temp-${Date.now()}`,
        contactId: selectedContact.id,
        content: content.trim(),
        direction: "outbound",
        status: "sent",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, optimisticMessage]);

      const response = await apiClient.post<Message>("/api/messages", {
        contactId: selectedContact.id,
        content: content.trim(),
      });

      if (response.success) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === optimisticMessage.id ? response.data : msg,
          ),
        );

        setContacts((prev) =>
          prev.map((c) =>
            c.id === selectedContact.id
              ? {
                  ...c,
                  lastMessage: {
                    content: content.trim(),
                    timestamp: new Date().toISOString(),
                  },
                }
              : c,
          ),
        );
      } else {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === optimisticMessage.id
              ? { ...msg, status: "failed" as const }
              : msg,
          ),
        );
      }

      setSendingMessage(false);
    },
    [selectedContact],
  );

  const updateContactTags = useCallback(
    (tags: string[]) => {
      if (!selectedContact) return;

      const updatedContact = { ...selectedContact, tags };
      setSelectedContact(updatedContact);

      setContacts((prev) =>
        prev.map((c) => (c.id === selectedContact.id ? updatedContact : c))
      );
    },
    [selectedContact]
  );

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  useEffect(() => {
    const loadContacts = async () => {
      setContactsLoading(true);
      setContactsError(null);

      const response = await apiClient.get<Contact[]>("/api/contacts");

      if (response.success) {
        setContacts(response.data);
      } else {
        setContactsError(response.errorMessage);
      }

      setContactsLoading(false);
    };

    loadContacts();
  }, []);

  const value: ChatContextData = {
    contacts,
    contactsLoading,
    contactsError,
    fetchContacts,
    selectedContact,
    selectContact,
    updateContactTags,
    messages,
    messagesLoading,
    messagesError,
    fetchMessages,
    sendMessage,
    sendingMessage,
    searchQuery,
    setSearchQuery,
    filteredContacts,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const context = useContext(ChatContext);

  if (context === undefined) {
    throw new Error("useChat must be used within a ChatProvider");
  }

  return context;
}
