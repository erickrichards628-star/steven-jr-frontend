export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

type ApiEnvelope<T> = { success: boolean; message: string; data?: T; errors?: unknown[]; meta?: Record<string, unknown> };
export type ApiMeta = { page?: number; limit?: number; total?: number; totalPages?: number };

function accessToken(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  return window.localStorage.getItem('sjnr_access_token') || undefined;
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');
  const token = accessToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  const body = (await response.json()) as ApiEnvelope<T>;
  if (!response.ok || !body.success) throw new Error(body.message || 'Request failed');
  return body.data as T;
}

export async function apiRequestWithMeta<T>(path: string, init: RequestInit = {}): Promise<{ data: T; meta: ApiMeta }> {
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json');
  const token = accessToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  const body = (await response.json()) as ApiEnvelope<T>;
  if (!response.ok || !body.success) throw new Error(body.message || 'Request failed');
  return { data: body.data as T, meta: body.meta ?? {} };
}

export const apiGet = <T>(path: string) => apiRequest<T>(path);
export const apiPost = <T>(path: string, data: unknown) => apiRequest<T>(path, { method: 'POST', body: JSON.stringify(data) });
export const apiPatch = <T>(path: string, data: unknown) => apiRequest<T>(path, { method: 'PATCH', body: JSON.stringify(data) });
export const apiDelete = <T = undefined>(path: string) => apiRequest<T>(path, { method: 'DELETE' });
export const apiGetPage = <T>(path: string) => apiRequestWithMeta<T>(path);

export function saveAuthTokens(tokens: { accessToken: string; refreshToken: string }) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('sjnr_access_token', tokens.accessToken);
  window.localStorage.setItem('sjnr_refresh_token', tokens.refreshToken);
}

export function clearAuthTokens() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem('sjnr_access_token');
  window.localStorage.removeItem('sjnr_refresh_token');
}
