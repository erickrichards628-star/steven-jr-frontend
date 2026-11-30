'use client';

import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { apiPost, clearAuthTokens } from '@/lib/api';

export function SignOutButton({ className = '' }: { className?: string }) {
  const router = useRouter();
  const signOut = async () => { try { await apiPost('/auth/logout', {}); } catch {} clearAuthTokens(); router.replace('/login'); };
  return <button onClick={() => void signOut()} className={className}><LogOut className="w-4 h-4" /> Sign Out</button>;
}
