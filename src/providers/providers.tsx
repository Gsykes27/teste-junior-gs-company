"use client";

import { ChatProvider } from "@/contexts";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return <ChatProvider>{children}</ChatProvider>;
}
