'use client';

import React, { useEffect, useState } from 'react';
import { Contact } from '@/types';

interface SidebarProps {
  onSelectContact: (contact: Contact) => void;
  selectedContactId?: string;
  onBackToDashboard: () => void;
}

export function Sidebar({ onSelectContact, selectedContactId, onBackToDashboard }: SidebarProps) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/contacts')
      .then((res) => res.json())
      .then((data) => {
        setContacts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside className="w-80 h-full border-r border-gray-200 bg-white flex flex-col shadow-sm z-10">
      <div className="p-4 border-b border-gray-100 bg-gray-50">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Conversas</h2>
        
        <button 
          onClick={onBackToDashboard}
          className={`w-full flex items-center gap-3 p-3 rounded-lg mb-4 transition-all border ${
            !selectedContactId 
              ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
              : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          <span className="font-semibold text-sm">Dashboard Geral</span>
        </button>
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="Buscar contato..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
          <svg className="w-4 h-4 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Carregando contatos...</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {filteredContacts.map((contact) => (
              <div 
                key={contact.id} 
                onClick={() => onSelectContact(contact)}
                className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors flex gap-3 items-center group ${
                  selectedContactId === contact.id ? 'bg-blue-50' : ''
                }`}
              >
                <div className="relative flex-shrink-0">
                  <img 
                    src={contact.profilePicture} 
                    alt={contact.name}
                    className="w-12 h-12 rounded-full object-cover border border-gray-200"
                  />
                  <span 
                    className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm ${
                      contact.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                    }`}
                    title={contact.status}
                  ></span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-semibold text-gray-900 truncate">{contact.name}</h4>
                    {contact.lastMessage && (
                      <span className="text-[10px] text-gray-400">
                        {new Date(contact.lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 truncate">
                    {contact.lastMessage?.content || "Sem mensagens"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="p-3 border-t border-gray-100 bg-gray-50 text-xs text-center text-gray-400">
        GS Company CRM v1.0
      </div>
    </aside>
  );
}