import { CircleAlert } from "lucide-react";

export interface ActionErrorProps {
  message: string | null;
  onRetry: () => Promise<void>;
}

export function ActionError({ message, onRetry }: ActionErrorProps) {
  return (
    <div className="p-6 text-center">
      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
        <CircleAlert className="w-6 h-6 text-red-500" />
      </div>
      <p className="text-sm text-gray-600 mb-3">{message}</p>
      <button
        onClick={onRetry}
        className="cursor-pointer text-sm text-blue-600 hover:underline"
      >
        Tentar novamente
      </button>
    </div>
  );
}
