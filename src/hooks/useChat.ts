import { useState, useEffect } from 'react';
import { Contact, Message, MessageTemplate, Tag, Note } from '@/types';

export function useChat(contact: Contact | null) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [templates, setTemplates] = useState<MessageTemplate[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);

  // Carga inicial (Tags e Templates)
  useEffect(() => {
    fetch('/api/templates').then(res => res.json()).then(setTemplates);
    fetch('/api/tags').then(res => res.json()).then(setTags);
  }, []);

  // Carga de dados do contacto
  useEffect(() => {
    if (contact) {
      setLoading(true);
      setMessages([]);
      fetch(`/api/messages?contactId=${contact.id}`)
        .then(res => res.json())
        .then(data => { setMessages(data); setLoading(false); });

      fetch(`/api/notes?contactId=${contact.id}`)
        .then(res => res.json())
        .then(setNotes);
    }
  }, [contact]);

  const sendMessage = async (content: string) => {
    if (!contact) return;
    const tempId = Date.now().toString();
    const optimisticMessage: Message = {
      id: tempId, contactId: contact.id, content,
      timestamp: new Date().toISOString(), direction: 'outbound', status: 'sent',
    };
    setMessages(prev => [...prev, optimisticMessage]);

    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contactId: contact.id, content }),
    });
    const saved = await res.json();
    setMessages(prev => prev.map(m => m.id === tempId ? saved : m));
  };

  const addNote = async (content: string) => {
    if (!contact) return;
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contactId: contact.id, content }),
    });
    const saved = await res.json();
    setNotes(prev => [saved, ...prev]);
  };

  return { messages, templates, tags, notes, loading, sendMessage, addNote };
}