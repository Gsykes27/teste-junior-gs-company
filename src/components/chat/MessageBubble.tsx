import { Message } from "@/types";
import { formatMessageTime } from "@/utils";
import { MessageStatusIcon } from "./MessageStausIcon";

export function MessageBubble({ message }: { message: Message }) {
  const isOutbound = message.direction === "outbound";

  return (
    <div
      className={`flex ${isOutbound ? "justify-end" : "justify-start"} mb-3`}
    >
      <div
        className={`max-w-[70%] px-4 py-2 rounded-2xl ${
          isOutbound
            ? "bg-blue-600 text-white rounded-br-md"
            : "bg-white text-gray-800 rounded-bl-md shadow-sm"
        }`}
      >
        <p className="text-sm whitespace-pre-wrap wrap-break-word">
          {message.content}
        </p>
        <div
          className={`flex items-center justify-end gap-1 mt-1 ${
            isOutbound ? "text-blue-100" : "text-gray-400"
          }`}
        >
          <span className="text-xs">
            {formatMessageTime(message.timestamp)}
          </span>
          {isOutbound && <MessageStatusIcon status={message.status} />}
        </div>
      </div>
    </div>
  );
}
