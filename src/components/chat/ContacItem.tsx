import { Contact } from "@/types";
import { formatRelativeTime } from "@/utils";
import Image from "next/image";

export function ContactItem({
  contact,
  isSelected,
  onClick,
}: {
  contact: Contact;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`p-4 cursor-pointer transition-colors flex gap-3 items-center group ${
        isSelected
          ? "bg-blue-50 border-l-4 border-blue-500"
          : "hover:bg-gray-50 border-l-4 border-transparent"
      }`}
    >
      <div className="relative shrink-0">
        <Image
          src={contact.profilePicture}
          alt={contact.name}
          className="rounded-full object-cover"
          width={38}
          height={38}
        />
        {contact.status === "active" && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3
            className={`font-medium truncate ${
              isSelected ? "text-blue-900" : "text-gray-900"
            }`}
          >
            {contact.name}
          </h3>
          {contact.lastMessage && (
            <span className="text-xs text-gray-400 shrink-0 ml-2">
              {formatRelativeTime(contact.lastMessage.timestamp)}
            </span>
          )}
        </div>

        {contact.lastMessage ? (
          <p className="text-sm text-gray-500 truncate">
            {contact.lastMessage.content}
          </p>
        ) : (
          <p className="text-sm text-gray-400 italic">Sem mensagens</p>
        )}
      </div>
    </div>
  );
}
