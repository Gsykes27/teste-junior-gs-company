function ContactSkeleton() {
  return (
    <div className="p-4 flex gap-3 items-center animate-pulse">
      <div className="w-12 h-12 rounded-full bg-gray-200 shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="h-4 bg-gray-200 rounded w-28 mb-2" />
        <div className="h-3 bg-gray-100 rounded w-40" />
      </div>
    </div>
  );
}

function MessageSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="flex justify-start">
        <div className="bg-gray-200 h-12 w-48 rounded-2xl rounded-bl-md" />
      </div>
      <div className="flex justify-end">
        <div className="bg-blue-200 h-12 w-56 rounded-2xl rounded-br-md" />
      </div>
      <div className="flex justify-start">
        <div className="bg-gray-200 h-16 w-64 rounded-2xl rounded-bl-md" />
      </div>
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
        >
          <div className="w-12 h-12 bg-gray-200 rounded-xl" />
          <div>
            <div className="h-6 bg-gray-200 rounded w-16 mb-1" />
            <div className="h-4 bg-gray-100 rounded w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

function TeamSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-3 p-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full" />
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded w-24 mb-1" />
            <div className="h-3 bg-gray-100 rounded w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}

function QueuesSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-3 p-3">
          <div className="w-3 h-3 bg-gray-200 rounded-full" />
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded w-32" />
          </div>
        </div>
      ))}
    </div>
  );
}

function SettingsSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-10 bg-gray-100 rounded-lg" />
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="w-10 h-10 bg-gray-100 rounded-lg" />
        ))}
      </div>
      <div className="h-24 bg-gray-100 rounded-lg" />
    </div>
  );
}

function CampaignsSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="h-5 bg-gray-200 rounded w-40" />
            <div className="h-6 bg-gray-200 rounded-full w-20" />
          </div>
          <div className="flex gap-4">
            <div className="h-4 bg-gray-100 rounded w-24" />
            <div className="h-4 bg-gray-100 rounded w-32" />
          </div>
        </div>
      ))}
    </div>
  );
}

export {
  ContactSkeleton,
  MessageSkeleton,
  StatsSkeleton,
  TeamSkeleton,
  QueuesSkeleton,
  SettingsSkeleton,
  CampaignsSkeleton,
};
