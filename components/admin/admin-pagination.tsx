import { ChevronLeft, ChevronRight } from 'lucide-react';

export function AdminPagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  if (totalPages <= 1) return null;
  return <div className="flex items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 text-sm"><span className="text-gray-500">Page {page} of {totalPages}</span><div className="flex gap-2"><button type="button" onClick={() => onChange(page - 1)} disabled={page <= 1} className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 disabled:opacity-40"><ChevronLeft className="h-4 w-4" /> Previous</button><button type="button" onClick={() => onChange(page + 1)} disabled={page >= totalPages} className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 disabled:opacity-40">Next <ChevronRight className="h-4 w-4" /></button></div></div>;
}
