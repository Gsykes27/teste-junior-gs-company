'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';

import type { Contact, Message, MessageTemplate } from '@/types';

type UiMessage = Message & {
  isOptimistic?: boolean;
};

type ChatWindowProps = {
  contact: Contact | null;
  messages: UiMessage[];
  isLoading: boolean;
  error: string | null;
  templates: MessageTemplate[];
  onSendMessage: (content: string) => Promise<void>;
};

function formatMessageTime(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function outboundStatusLabel(message: UiMessage): string {
  if (message.isOptimistic) return 'Enviando...';

  switch (message.status) {
    case 'sent':
      return 'Enviada';
    case 'delivered':
      return 'Entregue';
    case 'read':
      return 'Lida';
    case 'failed':
      return 'Falhou';
    default: {
      const exhaustive: never = message.status;
      return exhaustive;
    }
  }
}

function MessageBubble({ message }: { message: UiMessage }) {
  const isOutbound = message.direction === 'outbound';

  const bubbleClassName = isOutbound
    ? 'bg-[#d9fdd3] text-gray-900 rounded-2xl rounded-tr-sm'
    : 'bg-white text-gray-900 rounded-2xl rounded-tl-sm';

  const containerClassName = isOutbound ? 'justify-end' : 'justify-start';

  return (
    <div className={`w-full flex ${containerClassName}`}>
      <div className={`max-w-[75%] px-4 py-2 shadow-sm ${bubbleClassName}`}>
        <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
        <div className="mt-1 flex items-center justify-end gap-2">
          <span className="text-[11px] text-gray-500">{formatMessageTime(message.timestamp)}</span>
          {isOutbound ? (
            <span className="text-[11px] text-gray-400">{outboundStatusLabel(message)}</span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function EmptyChatState() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-2">
        <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        Selecione uma conversa ao lado para visualizar o histórico e enviar mensagens.
      </p>
      <div className="text-xs bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full mt-4">
        Ambiente de Teste
      </div>
    </div>
  );
}

export function ChatWindow({
  contact,
  messages,
  isLoading,
  error,
  templates,
  onSendMessage,
}: ChatWindowProps) {
  const [draft, setDraft] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('');
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const canSend = useMemo(() => Boolean(contact) && draft.trim().length > 0, [contact, draft]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [contact?.id, messages.length]);

  const handleTemplateChange = (templateId: string) => {
    setSelectedTemplateId(templateId);
    if (!templateId) return;

    const selected = templates.find((t) => t.id === templateId);
    if (selected) setDraft(selected.content);
  };

  const handleSend = async () => {
    const content = draft.trim();
    if (!contact || !content) return;

    setDraft('');
    setSelectedTemplateId('');
    await onSendMessage(content);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
        }}
      />

      <header className="h-16 border-b border-gray-200 bg-white flex items-center px-6 shadow-sm z-10">
        <div className="flex items-center gap-3 min-w-0">
          {contact ? (
            <Image
              src={contact.profilePicture}
              alt={contact.name}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          )}

          <div className="min-w-0">
            <h3 className="font-semibold text-gray-800 truncate">
              {contact ? contact.name : 'Selecione um contato'}
            </h3>
            <p className="text-xs text-gray-500 truncate">
              {contact ? contact.phoneNumber : 'Para começar o atendimento'}
            </p>
          </div>
        </div>
      </header>

      <div className="flex-1 p-6 overflow-y-auto relative z-0">
        {!contact ? (
          <EmptyChatState />
        ) : isLoading ? (
          <div className="text-center text-sm text-gray-500">Carregando mensagens...</div>
        ) : error ? (
          <div className="text-center">
            <p className="text-sm text-red-600 font-medium">Falha ao carregar mensagens</p>
            <p className="text-xs text-gray-500 mt-1">{error}</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center text-sm text-gray-500">Nenhuma mensagem ainda.</div>
        ) : (
          <div className="space-y-3">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <footer className="bg-white p-4 z-10">
        <div className="max-w-4xl mx-auto flex gap-3 items-end">
          {templates.length > 0 ? (
            <select
              className="hidden sm:block bg-white border border-gray-300 rounded-xl text-sm px-3 py-2 h-[46px]"
              value={selectedTemplateId}
              onChange={(e) => handleTemplateChange(e.target.value)}
              disabled={!contact}
            >
              <option value="">Templates</option>
              {templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          ) : null}

          <div className="flex-1 bg-white border border-gray-300 rounded-2xl flex items-center gap-2 px-4 py-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-shadow shadow-sm">
            <input
              type="text"
              placeholder={contact ? 'Digite uma mensagem...' : 'Selecione um contato para começar'}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void handleSend();
                }
              }}
              disabled={!contact}
              className="flex-1 py-2 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

          <button
            type="button"
            className={[
              'p-3 rounded-full transition-all transform shadow-md flex-shrink-0',
              canSend ? 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105' : 'bg-gray-200 text-gray-400',
            ].join(' ')}
            onClick={() => void handleSend()}
            disabled={!canSend}
            aria-label="Enviar mensagem"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </footer>
    </div>
  );
}
