'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Contact, Message } from '@/types';
import {
  useMessages,
  useSendMessage,
  useTemplates,
  useNotes,
  useAddNote,
  useTags,
  useQueues,
  useAssignContactTags,
} from '@/hooks/useApi';
import { formatTime } from '@/utils/format';
import { StatusIcon } from './StatusIcon';
import { PanelButton } from './PanelButton';
import { RightPanel, Panel } from './RightPanel';

interface ChatWindowProps {
  contact: Contact | null;
}

export function ChatWindow({ contact }: ChatWindowProps) {
  const [inputText, setInputText] = useState('');
  const [activePanel, setActivePanel] = useState<Panel>('none');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [noteInput, setNoteInput] = useState('');

  const { data: messages = [], isLoading: loadingMessages } = useMessages(contact?.id ?? null);
  const { mutate: sendMessage, isPending: sending } = useSendMessage();
  const { data: templates = [] } = useTemplates();
  const { data: notes = [], isLoading: loadingNotes } = useNotes(contact?.id ?? null);
  const { mutate: addNote, isPending: savingNote } = useAddNote();
  const { data: tags = [] } = useTags();
  const { data: queues = [] } = useQueues();
  const { mutate: assignTags } = useAssignContactTags();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const togglePanel = (panel: Panel) =>
    setActivePanel((prev) => (prev === panel ? 'none' : panel));

  const handleSend = () => {
    if (!inputText.trim() || !contact || sending) return;
    sendMessage({ contactId: contact.id, content: inputText.trim() });
    setInputText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSaveNote = () => {
    if (!noteInput.trim() || !contact || savingNote) return;
    addNote({ contactId: contact.id, content: noteInput.trim() });
    setNoteInput('');
  };

  if (!contact) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-full bg-[#f0f2f5]">
        <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-1">GS Company CRM</h3>
        <p className="text-sm text-gray-400 max-w-xs text-center">
          Selecione uma conversa na barra lateral para começar.
        </p>
        <span className="mt-4 text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
          Ambiente de Teste
        </span>
      </div>
    );
  }

  return (
    <div className="flex-1 flex h-full overflow-hidden">
      <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
        />

        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-5 shadow-sm z-10">
          <div className="flex items-center gap-3">
            <div className="relative">
              {contact.profilePicture ? (
                <Image
                  src={contact.profilePicture || '/default-avatar.png'}
                  alt={contact.name || 'avatar'}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover"
                  unoptimized
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                  {contact.name.charAt(0)}
                </div>
              )}
              <span
                className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                  contact.status === 'active' ? 'bg-green-400' : 'bg-gray-300'
                }`}
              />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 text-sm">{contact.name}</h3>
              <p className="text-xs text-gray-500">{contact.phoneNumber}</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <PanelButton active={activePanel === 'tags'} onClick={() => togglePanel('tags')} title="Tags" color="purple">
              🏷️
            </PanelButton>
            <PanelButton active={activePanel === 'queues'} onClick={() => togglePanel('queues')} title="Transferir fila" color="orange">
              🔀
            </PanelButton>
            <PanelButton active={activePanel === 'notes'} onClick={() => togglePanel('notes')} title="Notas internas" color="yellow">
              📝
            </PanelButton>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-4 relative z-0 space-y-1">
          {loadingMessages ? (
            <div className="flex justify-center items-center h-full">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-2">
              <span className="text-3xl">👋</span>
              <p className="text-sm">Nenhuma mensagem ainda. Diga olá!</p>
            </div>
          ) : (
            messages.map((msg: Message, idx: number) => {
              const isOut = msg.direction === 'outbound';
              const isOptimistic = msg.id.startsWith('temp-');
              const prev = messages[idx - 1];
              const showDate =
                !prev ||
                new Date(msg.timestamp).toDateString() !== new Date(prev.timestamp).toDateString();

              return (
                <React.Fragment key={msg.id}>
                  {showDate && (
                    <div className="flex justify-center my-3">
                      <span className="bg-white/80 text-gray-500 text-xs px-3 py-1 rounded-full shadow-sm">
                        {new Date(msg.timestamp).toLocaleDateString('pt-BR', {
                          weekday: 'long', day: 'numeric', month: 'long',
                        })}
                      </span>
                    </div>
                  )}
                  <div className={`flex ${isOut ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[70%] px-4 py-2 rounded-2xl shadow-sm text-sm leading-relaxed transition-opacity ${
                        isOut
                          ? 'bg-[#d9fdd3] text-gray-800 rounded-br-sm'
                          : 'bg-white text-gray-800 rounded-bl-sm'
                      } ${isOptimistic ? 'opacity-60' : 'opacity-100'}`}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                      <div className={`flex items-center gap-1 mt-0.5 ${isOut ? 'justify-end' : 'justify-start'}`}>
                        <span className="text-[10px] text-gray-400">{formatTime(msg.timestamp)}</span>
                        {isOut && <StatusIcon status={msg.status} />}
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {activePanel === 'templates' && templates.length > 0 && (
          <div className="absolute bottom-24 left-4 right-4 z-20 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
              <span className="text-xs font-semibold text-gray-600">⚡ Respostas Rápidas</span>
              <button onClick={() => setActivePanel('none')} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="max-h-48 overflow-y-auto divide-y divide-gray-50">
              {templates.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => {
                    setInputText(tpl.content);
                    setActivePanel('none');
                    inputRef.current?.focus();
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors"
                >
                  <p className="text-xs font-semibold text-blue-600">{tpl.name}</p>
                  <p className="text-sm text-gray-700 mt-0.5 truncate">{tpl.content}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        <footer className="bg-white border-t border-gray-100 p-4 z-10">
          <div className="flex gap-3 items-end">
            <button
              onClick={() => togglePanel('templates')}
              title="Respostas rápidas"
              className={`p-2.5 rounded-xl transition-colors shrink-0 ${
                activePanel === 'templates'
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-400 hover:text-blue-500 hover:bg-blue-50'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>

            <div className="flex-1 bg-white border border-gray-300 rounded-2xl flex items-center px-4 py-2 focus-within:ring-2 focus-within:ring-green-500 focus-within:border-transparent shadow-sm transition-shadow">
              <input
                ref={inputRef}
                type="text"
                placeholder="Digite uma mensagem..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 py-1.5 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 text-sm"
              />
            </div>

            <button
              onClick={handleSend}
              disabled={!inputText.trim() || sending}
              className="bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition-all transform hover:scale-105 shadow-md shrink-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </footer>
      </div>

      {activePanel !== 'none' && activePanel !== 'templates' && (
        <RightPanel
          panel={activePanel}
          contact={contact}
          notes={notes}
          loadingNotes={loadingNotes}
          noteInput={noteInput}
          savingNote={savingNote}
          onNoteInput={setNoteInput}
          onSaveNote={handleSaveNote}
          tags={tags}
          queues={queues}
          onApplyTags={(tagNames) => assignTags({ contactId: contact.id, tags: tagNames })}
          onClose={() => setActivePanel('none')}
        />
      )}
    </div>
  );
}
