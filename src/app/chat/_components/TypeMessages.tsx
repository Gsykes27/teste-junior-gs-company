import { Message, Note } from "@/types";

interface TypeMessagesProps {
  message: Message | Note;
}

export function TypeMessages({ message }: TypeMessagesProps) {
  const isNote = "isNote" in message && message.isNote;
  const msg = message as Message;
  const isInbound = msg.direction === "inbound";

  if (isNote) {
    return (
      <div className="flex justify-end my-4">
        <div className="bg-yellow-50 border-l-4 border-yellow-200 rounded-md px-4 py-2 max-w-[80%] shadow-sm relative overflow-hidden group">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold text-yellow-700 uppercase tracking-wider">
              Nota Interna
            </span>
          </div>
          <p className="text-sm text-yellow-900 leading-relaxed font-medium">
            {message.content}
          </p>
          <div className="flex justify-end mt-1">
            <span className="text-[10px] text-yellow-600/70">
              {new Date(message.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex ${isInbound ? "justify-start" : "justify-end"} group animate-in fade-in slide-in-from-bottom-2 duration-300`}
    >
      <div
        className={`max-w-[70%] rounded-2xl px-1 py-1 shadow-sm relative transition-all ${
          isInbound
            ? "bg-white text-gray-800 rounded-tl-none border border-gray-100"
            : "bg-blue-500 text-white rounded-tr-none shadow-blue-100"
        }`}
      >
        <div className="px-3 py-2">
          <p className="text-sm leading-relaxed wrap-break-word">
            {msg.content}
          </p>

          <div
            className={`flex items-center justify-end gap-1.5 mt-1 ${isInbound ? "text-gray-400" : "text-blue-100"}`}
          >
            <span className="text-[10px] font-medium">
              {new Date(msg.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            {!isInbound && (
              <div className="flex">
                {msg.status === "read" ? (
                  <div className="flex -space-x-1.5">
                    <svg
                      className="w-3.5 h-3.5 text-blue-300"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <svg
                      className="w-3.5 h-3.5 text-blue-300"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                ) : (
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
