import { Loader2 } from 'lucide-react';

export function AdminLoading({ label = 'Loading…' }: { label?: string }) {
  return <div className="flex min-h-40 items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-white text-sm text-gray-500"><Loader2 className="h-5 w-5 animate-spin text-[#C89B3C]" />{label}</div>;
}

export function AdminTableSkeleton({ rows = 6, columns = 5 }: { rows?: number; columns?: number }) {
  return <div className="space-y-3 p-5">{Array.from({ length: rows }).map((_, row) => <div key={row} className="skeleton grid h-10 gap-4 rounded-lg" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>{Array.from({ length: columns }).map((__, column) => <span key={column} />)}</div>)}</div>;
}
