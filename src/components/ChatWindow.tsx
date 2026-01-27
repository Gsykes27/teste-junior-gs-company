'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Contact, Message, MessageTemplate, Tag, Note } from '@/types';
import { Dashboard } from './Dashboard';

interface ChatWindowProps {
  contact: Contact | null;
}

export function ChatWindow({ contact }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [templates, setTemplates] = useState<MessageTemplate[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [showTemplates, setShowTemplates] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Load Initial Data
  useEffect(() => {
    fetch('/api/templates').then(res => res.json()).then(setTemplates);
    fetch('/api/tags').then(res => res.json()).then(setTags);
  }, []);

  // Load Messages & Notes when contact changes
  useEffect(() => {
    if (contact) {
      setLoading(true);
      setMessages([]);
      
      fetch(`/api/messages?contactId=${contact.id}`)
        .then((res) => res.json())
        .then((data) => {
          setMessages(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));

      fetch(`/api/notes?contactId=${contact.id}`)
        .then(res => res.json())
        .then(setNotes)
        .catch(err => console.error("Erro ao carregar notas:", err));
    }
  }, [contact]);

  const handleAddNote = async () => {
    if (!newNote.trim() || !contact) return;
    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contactId: contact.id, content: newNote }),
      });
      if (response.ok) {
        const savedNote = await response.json();
        setNotes(prev => [savedNote, ...prev]);
        setNewNote('');
      }
    } catch (error) { console.error("Erro ao salvar nota:", error); }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !contact) return;
    const newMessageContent = inputValue;
    setInputValue('');

    const tempId = Date.now().toString();
    const optimisticMessage: Message = {
      id: tempId, contactId: contact.id, content: newMessageContent,
      timestamp: new Date().toISOString(), direction: 'outbound', status: 'sent',
    };

    setMessages((prev) => [...prev, optimisticMessage]);

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contactId: contact.id, content: newMessageContent }),
      });
      if (!response.ok) throw new Error('Falha ao enviar');
      const savedMessage = await response.json();
      setMessages((prev) => prev.map((m) => (m.id === tempId ? savedMessage : m)));
    } catch (error) {
      alert('Erro ao enviar mensagem.');
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}>
      </div>

      {/* Header */}
      <header className="h-16 border-b border-gray-200 bg-white flex items-center px-6 shadow-sm z-20">
        <div className="flex items-center gap-3">
          {contact ? (
            <>
              <img src={contact.profilePicture} className="w-10 h-10 rounded-full object-cover" alt={contact.name} />
              <div>
                <h3 className="font-semibold text-gray-800">{contact.name}</h3>
                <div className="flex gap-1 mt-1">
                  {contact.tags.map(tagName => {
                    const tagInfo = tags.find(t => t.name === tagName);
                    return (
                      <span key={tagName} style={{ backgroundColor: tagInfo?.color || '#e2e8f0' }}
                            className="text-[10px] text-white px-2 py-0.5 rounded-full font-medium">
                        {tagName}
                      </span>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <h3 className="font-semibold text-gray-800">Selecione um contato</h3>
          )}
        </div>
        {contact && (
          <button onClick={() => setShowNotes(!showNotes)}
            className={`ml-auto text-xs px-3 py-1 rounded-md transition-all font-medium border ${
              showNotes ? 'bg-blue-100 text-blue-600 border-blue-200' : 'bg-gray-100 text-gray-600 border-transparent'
            }`}>
            {showNotes ? 'Esconder Notas' : 'Notas Internas'}
          </button>
        )}
      </header>

      {/* Main Content Area (Messages + Notes Panel) */}
      <div className="flex-1 flex overflow-hidden relative">
        <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto relative z-0 scroll-smooth">
          {!contact ? (
            <div className="flex flex-col h-full bg-gray-50/50">
              <div className="p-8 text-center">
                <h2 className="text-2xl font-black text-gray-800">Painel de Controlo</h2>
                <p className="text-sm text-gray-500">Visão geral do sistema em tempo real</p>
              </div>
              <Dashboard />
              <div className="flex-1 flex flex-col items-center justify-center opacity-40 pointer-events-none">
                <p className="text-xs text-gray-400">Selecione um contacto para iniciar conversa</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`max-w-[70%] p-3 rounded-lg shadow-sm ${
                  msg.direction === 'outbound' ? 'self-end bg-[#dcf8c6]' : 'self-start bg-white'
                }`}>
                  <p className="text-sm">{msg.content}</p>
                  <span className="text-[10px] text-gray-400 block mt-1 text-right">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notes Panel Lateral */}
        {showNotes && contact && (
          <div className="w-72 bg-white border-l border-gray-200 shadow-xl z-10 flex flex-col animate-in slide-in-from-right">
            <div className="p-4 border-b bg-gray-50">
              <h4 className="font-bold text-gray-700 text-sm">Notas Privadas</h4>
            </div>
            <div className="p-4 border-b">
              <textarea value={newNote} onChange={(e) => setNewNote(e.target.value)}
                placeholder="Lembrete privado..." className="w-full text-sm border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500" rows={3} />
              <button onClick={handleAddNote} disabled={!newNote.trim()}
                className="w-full mt-2 bg-blue-600 text-white text-xs font-bold py-2 rounded-lg disabled:bg-gray-300">
                Adicionar Nota
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
              {notes.map(note => (
                <div key={note.id} className="bg-yellow-50 p-2 rounded border border-yellow-100 shadow-sm">
                  <p className="text-xs text-gray-800">{note.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Area */}
      <footer className="bg-white p-4 z-20 border-t border-gray-100">
        <div className="max-w-4xl mx-auto flex gap-3 items-end relative">
          {/* Pop-up Templates */}
          {showTemplates && (
            <div className="absolute bottom-16 left-0 bg-white border border-gray-200 rounded-lg shadow-xl p-2 z-50 w-64">
              <h4 className="text-[10px] font-bold text-gray-400 mb-2 px-2 uppercase">Respostas Rápidas</h4>
              <div className="max-h-48 overflow-y-auto flex flex-col gap-1">
                {templates.map(t => (
                  <button key={t.id} onClick={() => { setInputValue(t.content); setShowTemplates(false); }}
                    className="text-left text-sm p-2 hover:bg-blue-50 rounded">
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button onClick={() => setShowTemplates(!showTemplates)}
            className={`p-2 transition-colors ${showTemplates ? 'text-blue-600' : 'text-gray-400'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>

          <div className="flex-1 bg-gray-100 rounded-2xl flex items-center px-4 py-1 focus-within:bg-white border border-transparent focus-within:border-gray-300 transition-all">
            <input type="text" placeholder={contact ? "Digite uma mensagem..." : "Selecione um contato"}
              value={inputValue} onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={!contact} className="flex-1 py-2 bg-transparent focus:outline-none text-gray-700" />
          </div>

          <button onClick={handleSendMessage} disabled={!contact || !inputValue.trim()}
            className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 disabled:bg-gray-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </footer>
    </div>
  );
}