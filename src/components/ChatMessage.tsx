import { Message } from '@/types';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isOutbound = message.direction === 'outbound';
  
  return (
    <div className={`max-w-[70%] p-3 rounded-lg shadow-sm ${
      isOutbound ? 'self-end bg-[#dcf8c6]' : 'self-start bg-white'
    }`}>
      <p className="text-sm text-gray-800">{message.content}</p>
      <span className="text-[10px] text-gray-400 block mt-1 text-right">
        {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </span>
    </div>
  );
}