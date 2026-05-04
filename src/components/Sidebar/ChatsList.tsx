import Image from 'next/image';
import { Contact } from '@/types';
import { formatTimestamp } from '@/utils/format';

const TAG_COLORS: Record<string, string> = {
  Lead: 'bg-orange-100 text-orange-700',
  WhatsApp: 'bg-green-100 text-green-700',
  Cliente: 'bg-blue-100 text-blue-700',
  Suporte: 'bg-purple-100 text-purple-700',
  Inativo: 'bg-gray-100 text-gray-500',
  Financeiro: 'bg-yellow-100 text-yellow-700',
  'Lead Quente': 'bg-red-100 text-red-700',
};

interface ChatsListProps {
  contacts: Contact[];
  loading: boolean;
  selectedContact: Contact | null;
  onSelect: (c: Contact) => void;
}

export function ChatsList({ contacts, loading, selectedContact, onSelect }: ChatsListProps) {
  if (loading) {
    return (
      <div className="divide-y divide-gray-50">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-4 flex gap-3 items-center">
            <div className="w-11 h-11 rounded-full bg-gray-200 shrink-0 animate-pulse" />
            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded w-28 mb-2 animate-pulse" />
              <div className="h-3 bg-gray-100 rounded w-40 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="p-8 text-center">
        <p className="text-sm text-gray-500">Nenhum contato encontrado.</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-50">
      {contacts.map((contact) => (
        <button
          key={contact.id}
          onClick={() => onSelect(contact)}
          className={`w-full text-left p-4 hover:bg-gray-50 transition-colors flex gap-3 items-start ${
            selectedContact?.id === contact.id ? 'bg-green-50 border-r-2 border-green-500' : ''
          }`}
        >
          <div className="relative shrink-0">
            {contact.profilePicture ? (
              <Image
                src={contact.profilePicture || '/default-avatar.png'}
                alt={contact.name || 'avatar'}
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover"
                unoptimized
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-sm">
                {contact.name.charAt(0)}
              </div>
            )}
            <span
              className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                contact.status === 'active' ? 'bg-green-400' : 'bg-gray-300'
              }`}
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-0.5">
              <span className="font-semibold text-gray-800 text-sm truncate">{contact.name}</span>
              {contact.lastMessage && (
                <span className="text-[10px] text-gray-400 shrink-0 ml-1">
                  {formatTimestamp(contact.lastMessage.timestamp)}
                </span>
              )}
            </div>
            {contact.lastMessage ? (
              <p className="text-xs text-gray-500 truncate">{contact.lastMessage.content}</p>
            ) : (
              <p className="text-xs text-gray-400 italic">Sem mensagens</p>
            )}
            {contact.tags && contact.tags.length > 0 && (
              <div className="flex gap-1 mt-1.5 flex-wrap">
                {contact.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                      TAG_COLORS[tag] ?? 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
