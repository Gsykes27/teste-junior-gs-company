
export function SidebarSkeleton() {
  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-white">
      <div className="divide-y divide-gray-50">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="p-3 flex gap-3 items-center border-l-4 border-transparent">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex-shrink-0 animate-pulse" />

            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-2">
                <div className="h-4 bg-gray-100 rounded w-24 animate-pulse" />
                <div className="h-2 bg-gray-50 rounded w-8 animate-pulse" />
              </div>
              <div className="h-3 bg-gray-50 rounded w-full animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}