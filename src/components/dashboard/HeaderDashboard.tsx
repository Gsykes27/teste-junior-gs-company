import { LayoutDashboard, Megaphone, MessageSquare } from "lucide-react";
import Link from "next/link";

export function HeaderDashboard() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <LayoutDashboard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Gestão & Dashboard
              </h1>
              <p className="text-sm text-gray-500">GS Company CRM</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/campaigns"
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Megaphone className="w-5 h-5" />
              <span>Ir para Campanhas</span>
            </Link>
            <Link
              href="/chat"
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Ir para Chat</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
