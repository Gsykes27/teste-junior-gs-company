import { Message } from '@/types';

export function StatusIcon({ status }: { status: Message['status'] }) {
  if (status === 'read')
    return (
      <span className="text-blue-400" title="Lida">
        <svg className="w-4 h-3 inline" fill="none" viewBox="0 0 20 12">
          <path d="M1 6l4 4L14 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 6l4 4L20 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  if (status === 'delivered')
    return (
      <span className="text-gray-400" title="Entregue">
        <svg className="w-4 h-3 inline" fill="none" viewBox="0 0 20 12">
          <path d="M1 6l4 4L14 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 6l4 4L20 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  if (status === 'sent')
    return (
      <span className="text-gray-400" title="Enviada">
        <svg className="w-3 h-3 inline" fill="none" viewBox="0 0 12 12">
          <path d="M1 6l4 4 6-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  return <span className="text-gray-300 text-[10px]">⏱</span>;
}
