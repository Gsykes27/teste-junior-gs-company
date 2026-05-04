import Image from 'next/image';
import { User } from '@/types';

const ROLE_LABEL: Record<string, string> = {
  admin: 'Admin',
  agent: 'Agente',
  supervisor: 'Supervisor',
};

function UserRow({ user }: { user: User }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        {user.avatar ? (
          <Image
            src={user.avatar}
            alt={user.name || 'avatar'}
            width={36}
            height={36}
            className="w-9 h-9 rounded-full object-cover"
            unoptimized
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold">
            {user.name.charAt(0)}
          </div>
        )}
        <span
          className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
            user.isOnline ? 'bg-green-400' : 'bg-gray-300'
          }`}
        />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-800">{user.name}</p>
        <p className="text-[10px] text-gray-400">{ROLE_LABEL[user.role] ?? user.role}</p>
      </div>
    </div>
  );
}

export function TeamList({ users, loading }: { users: User[]; loading: boolean }) {
  if (loading) {
    return (
      <div className="p-4 space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex gap-3 items-center">
            <div className="w-9 h-9 rounded-full bg-gray-200 animate-pulse" />
            <div className="flex-1">
              <div className="h-3.5 bg-gray-200 rounded w-24 mb-1 animate-pulse" />
              <div className="h-3 bg-gray-100 rounded w-16 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  const online = users.filter((u) => u.isOnline);
  const offline = users.filter((u) => !u.isOnline);

  return (
    <div className="p-4 space-y-4">
      {online.length > 0 && (
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
            Online — {online.length}
          </p>
          <div className="space-y-2">
            {online.map((u) => <UserRow key={u.id} user={u} />)}
          </div>
        </div>
      )}
      {offline.length > 0 && (
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
            Offline — {offline.length}
          </p>
          <div className="space-y-2">
            {offline.map((u) => <UserRow key={u.id} user={u} />)}
          </div>
        </div>
      )}
    </div>
  );
}
