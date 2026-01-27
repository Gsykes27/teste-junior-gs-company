import { User } from "@/types";
import Image from "next/image";

const ROLE_LABELS: Record<User["role"], string> = {
  admin: "Admin",
  agent: "Agente",
  supervisor: "Supervisor",
};

export function UserItem({ user }: { user: User }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
      <div className="relative">
        <Image
          src={user.avatar || ""}
          alt={user.name}
          width={40}
          height={40}
          className="rounded-full"
        />
        <span
          className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
            user.isOnline ? "bg-green-500" : "bg-gray-400"
          }`}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 truncate">{user.name}</p>
        <p className="text-xs text-gray-500">{ROLE_LABELS[user.role]}</p>
      </div>
      <span
        className={`text-xs px-2 py-1 rounded-full ${
          user.isOnline
            ? "bg-green-100 text-green-700"
            : "bg-gray-100 text-gray-600"
        }`}
      >
        {user.isOnline ? "Online" : "Offline"}
      </span>
    </div>
  );
}
