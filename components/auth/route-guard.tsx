'use client';

import { ReactNode, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { apiGet, clearAuthTokens } from '@/lib/api';

interface CurrentUser { roles: Array<{ role: { code: string } }> }

export function RouteGuard({ children, role }: { children: ReactNode; role: 'ADMIN' | 'CUSTOMER' }) {
  const router = useRouter();
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('sjnr_access_token')) { router.replace(`/login?next=${encodeURIComponent(pathname)}`); return; }
    void apiGet<CurrentUser>('/auth/me').then((user) => {
      const roles = user.roles.map((item) => item.role.code);
      const canAccess = role === 'ADMIN'
        ? roles.includes('ADMIN')
        : roles.includes('CUSTOMER') || roles.includes('ADMIN');
      if (canAccess) setAllowed(true);
      else router.replace(roles.includes('ADMIN') ? '/admin' : roles.includes('CUSTOMER') ? '/dashboard' : '/login');
    }).catch(() => { clearAuthTokens(); router.replace('/login'); });
  }, [pathname, role, router]);

  if (!allowed) return <div className="min-h-screen bg-gray-50 flex items-center justify-center text-sm text-gray-500">Loading account…</div>;
  return <>{children}</>;
}
