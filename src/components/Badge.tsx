export default function UnreadBadge({ count }: { count: number }) {
    if (count <= 0) return null;
  
    return (
      <span className="min-w-[20px] h-5 px-1.5 flex items-center justify-center rounded-full bg-green-500 text-white text-xs font-medium">
        {count > 99 ? '99+' : count}
      </span>
    );
  }