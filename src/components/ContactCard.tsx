import { Contact, Message } from "@/types";
import { formatPhone } from "@/utils/formatPhone";
import { formatTime } from "@/utils/formatTime";
import UnreadBadge from "./Badge";
import getInitials from "@/utils/Initials";
import { Status, StatusType } from "@/components/Status";
import { getUnreadCount } from "@/utils/unread";

function tagColorClasses(color?: string) {
  switch ((color ?? "").toLowerCase()) {
    case "red":
      return "bg-red-50 text-red-700 border-red-200";
    case "green":
      return "bg-green-50 text-green-700 border-green-200";
    case "blue":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "yellow":
      return "bg-yellow-50 text-yellow-700 border-yellow-200";
    case "gray":
      return "bg-gray-50 text-gray-700 border-gray-200";
    default:
      return "bg-gray-50 text-gray-700 border-gray-200";
  }
}

export default function ContactCard({
  contact,
  messages,
}: {
  contact: Contact;
  messages: Message[];
}) {
  const unreadCount = getUnreadCount(messages, contact.id);
  const initials = getInitials(contact.name);
  const tags = contact.tags ?? [];
  const visibleTags = tags.slice(0, 2);
  const remainingTagsCount = Math.max(0, tags.length - visibleTags.length);

  const lastMessage = (() => {
    const last = messages
      .filter((m) => m.contactId === contact.id)
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      )[0];

    if (last) return { content: last.content, timestamp: last.timestamp };
    return contact.lastMessage;
  })();

  return (
    <div className="p-3 hover:bg-gray-50 cursor-pointer transition-colors flex gap-3 items-start">
      <div className="w-12 h-12 rounded-full bg-gray-200 shrink-0 flex items-center justify-center text-sm font-medium">
        {initials}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center gap-2">
          <span className="text-sm font-medium truncate">{contact.name}</span>
          <Status status={contact.status as StatusType} />
        </div>

        {visibleTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {visibleTags.map((t) => (
              <span
                key={t.id}
                className={[
                  "text-[11px] leading-4 px-2 py-0.5 rounded-full border",
                  tagColorClasses(t.color),
                ].join(" ")}
              >
                {t.name}
              </span>
            ))}
            {remainingTagsCount > 0 && (
              <span className="text-[11px] leading-4 px-2 py-0.5 rounded-full border bg-white text-gray-600 border-gray-200">
                +{remainingTagsCount}
              </span>
            )}
          </div>
        )}

        <div className="text-xs text-gray-400">
          {formatPhone(contact.phoneNumber)}
        </div>

        <div className="flex justify-between items-center gap-2">
          {/* TODO: Tooltip com a mensagem completa */}
          <div className="text-sm text-gray-600 truncate mt-1">
            {lastMessage?.content ?? ""}
          </div>
          <span className="text-xs text-gray-400 shrink-0">
            {formatTime(lastMessage?.timestamp)}
          </span>
          {unreadCount > 0 && <UnreadBadge count={unreadCount} />}
        </div>
      </div>
    </div>
  );
}
