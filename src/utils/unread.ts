import { Message } from "@/types";

export function getUnreadCount(messages: Message[], contactId: string) {
  return messages.filter(
    (msg) =>
      msg.contactId === contactId &&
      msg.direction === "inbound" &&
      msg.status !== "read",
  ).length;
}

export function hasUnread(messages: Message[], contactId: string) {
  return getUnreadCount(messages, contactId) > 0;
}
