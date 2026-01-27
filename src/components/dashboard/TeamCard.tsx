"use client";

import { useUsers } from "@/hooks";
import { Users } from "lucide-react";
import { TeamSkeleton } from "../Skeletons";
import { UserItem } from "./UserItem";

export function TeamCard() {
  const { users, onlineUsers, loading, error, fetchUsers } = useUsers();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          <h2 className="font-semibold text-gray-900">Equipe</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            {onlineUsers.length}/{users.length} online
          </span>
        </div>
      </div>

      {loading && <TeamSkeleton />}

      {error && (
        <div className="text-center py-4">
          <p className="text-sm text-red-500">{error}</p>
          <button
            onClick={fetchUsers}
            className="cursor-pointer text-sm text-blue-600 hover:underline mt-2"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-1 max-h-80 overflow-y-auto">
          {users.map((user) => (
            <UserItem key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}
