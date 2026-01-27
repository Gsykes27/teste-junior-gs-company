'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Contact } from '@/types';
import { useChat } from '@/hooks/useChat';
import { Dashboard } from './Dashboard';
import { ChatMessage } from './ChatMessage';
import { NotesPanel } from './NotesPanel';

export function ChatWindow({ contact }: { contact: Contact | null }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState('');
  const [newNote, setNewNote] = useState('');
  const [showNotes, setShowNotes] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);

  const { messages, templates, tags, notes, sendMessage, addNote } = useChat(contact);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = () => {
    sendMessage(inputValue);
    setInputValue('');
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative overflow-hidden">
      {contact && <div className="absolute inset-0 opacity-5 pointer-events-none z-0" style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}></div>}

      <header className="h-16 border-b border-gray-200 bg-white flex items-center px-6 shadow-sm z-20">
        <div className="flex items-center gap-3 flex-1">
          {contact ? (
            <>
              <img src={contact.profilePicture} className="w-10 h-10 rounded-full object-cover" alt="" />
              <div>
                <h3 className="font-semibold text-gray-800">{contact.name}</h3>
                <div className="flex gap-1 mt-1">
                  {contact.tags.map(t => (
                    <span key={t} style={{ backgroundColor: tags.find(tag => tag.name === t)?.color || '#eee' }} className="text-[10px] text-white px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            </>
          ) : <h3 className="font-semibold text-gray-800">Selecione um contato</h3>}
        </div>
        {contact && <button onClick={() => setShowNotes(!showNotes)} className="ml-auto text-xs px-3 py-1 rounded-md border">Notas</button>}
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto relative z-10 scroll-smooth">
          {!contact ? (
            <div className="flex flex-col h-full bg-gray-50/50 relative z-10"><Dashboard /></div>
          ) : (
            <div className="flex flex-col gap-4 relative z-10">
              {messages.map(msg => <ChatMessage key={msg.id} message={msg} />)}
            </div>
          )}
        </div>
        {showNotes && contact && <NotesPanel notes={notes} newNote={newNote} onNoteChange={setNewNote} onAddNote={() => { addNote(newNote); setNewNote(''); }} />}
      </div>

      <footer className="bg-white p-4 z-20 border-t border-gray-100">
        <div className="max-w-4xl mx-auto flex gap-3 items-end relative">
          {showTemplates && (
            <div className="absolute bottom-16 left-0 bg-white border rounded-lg shadow-xl p-2 z-50 w-64">
              {templates.map(t => (
                <button key={t.id} onClick={() => { setInputValue(t.content); setShowTemplates(false); }} className="text-left text-sm p-2 hover:bg-blue-50 w-full rounded">{t.name}</button>
              ))}
            </div>
          )}
          <button onClick={() => setShowTemplates(!showTemplates)} className="p-2 text-gray-400">Templates</button>
          <input value={inputValue} onChange={e => setInputValue(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} className="flex-1 bg-gray-100 rounded-2xl px-4 py-2 outline-none" placeholder="Mensagem..." disabled={!contact} />
          <button onClick={handleSend} disabled={!inputValue.trim()} className="bg-blue-600 text-white p-3 rounded-full">Enviar</button>
        </div>
      </footer>
    </div>
  );
}