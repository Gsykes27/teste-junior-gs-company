
export function ChatMessageSkeleton() {
  return (
    <div className="flex flex-col space-y-4 animate-pulse">
      <div className="flex justify-start">
        <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 border border-gray-100 w-64 shadow-sm">
          <div className="h-3 bg-gray-200 rounded-full w-full mb-2"></div>
          <div className="h-3 bg-gray-100 rounded-full w-4/5"></div>
          <div className="flex justify-end mt-2">
            <div className="h-2 bg-gray-50 rounded-full w-8"></div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <div className="bg-gray-200 rounded-2xl rounded-tr-none px-4 py-3 w-48 shadow-sm">
          <div className="h-3 bg-gray-100/50 rounded-full w-full mb-2"></div>
          <div className="h-3 bg-gray-100/30 rounded-full w-2/3"></div>
          <div className="flex justify-end mt-2">
            <div className="h-2 bg-gray-100/40 rounded-full w-10"></div>
          </div>
        </div>
      </div>

      <div className="flex justify-start">
        <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 border border-gray-100 w-56 shadow-sm">
          <div className="h-3 bg-gray-200 rounded-full w-full mb-2"></div>
          <div className="h-3 bg-gray-100 rounded-full w-1/2"></div>
          <div className="flex justify-end mt-2">
            <div className="h-2 bg-gray-50 rounded-full w-8"></div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <div className="bg-gray-200 rounded-2xl rounded-tr-none px-4 py-3 w-64 shadow-sm">
          <div className="h-3 bg-gray-100/50 rounded-full w-full mb-2"></div>
          <div className="h-3 bg-gray-100/30 rounded-full w-3/4"></div>
          <div className="flex justify-end mt-2">
            <div className="h-2 bg-gray-100/40 rounded-full w-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
}