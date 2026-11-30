'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, Lock, Mail, Phone, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiPost, saveAuthTokens } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface AuthResponse { accessToken: string; refreshToken: string; user: { roles: string[] } }

export function AuthPage({ initialMode = 'login' }: { initialMode?: 'login' | 'register' }) {
  const router = useRouter();
  const { toast } = useToast();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const response = mode === 'login'
        ? await apiPost<AuthResponse>('/auth/login', { email, password })
        : await apiPost<AuthResponse>('/auth/register', { name, email, password, phone: phone.trim() || undefined });
      saveAuthTokens(response);
      toast({ title: mode === 'login' ? 'Welcome back' : 'Account created', description: 'Redirecting to your account…' });
      router.replace(response.user.roles.includes('ADMIN') ? '/admin' : '/dashboard');
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Unable to complete authentication';
      setError(message);
      toast({ title: 'Authentication failed', description: message, variant: 'destructive' });
    } finally { setSubmitting(false); }
  };

  const isLogin = mode === 'login';
  const switchMode = (nextMode: 'login' | 'register') => { setMode(nextMode); setError(''); };

  return (
    <main className="flex h-[100dvh] flex-col overflow-hidden bg-[#111111]">
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 pt-16 sm:px-4">
        <div className="flex min-h-0 w-full max-w-6xl flex-col items-center justify-center gap-4 xl:flex-row xl:gap-12">
          <div className="w-full max-w-md shrink-0 rounded-2xl bg-white p-4 shadow-2xl sm:p-5 lg:p-6">
            <Link href="/" className="mb-4 flex items-center gap-3 sm:mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#C89B3C] bg-[#111111]"><span className="font-serif font-bold text-[#C89B3C]">SJ</span></div>
              <div><p className="font-serif text-lg font-bold">Steve JNR</p><p className="text-[9px] uppercase tracking-[0.3em] text-[#C89B3C]">Furnitures</p></div>
            </Link>
            <div className="mb-4 flex gap-1 rounded-lg bg-gray-100 p-1">
              <button type="button" onClick={() => switchMode('login')} className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${isLogin ? 'bg-white text-[#111111] shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>Sign in</button>
              <button type="button" onClick={() => switchMode('register')} className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${!isLogin ? 'bg-white text-[#111111] shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>Sign up</button>
            </div>
            <h1 className="mb-1 font-serif text-2xl font-bold">{isLogin ? 'Welcome back' : 'Create your account'}</h1>
            <p className="mb-4 text-xs text-gray-500">{isLogin ? 'Sign in to continue to your account.' : 'Register for a customer account.'}</p>
            <form onSubmit={submit} className="space-y-2.5">
              {!isLogin && <label className="block"><span className="text-xs font-medium">Full name</span><div className="relative mt-1"><User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" /><input required minLength={2} value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-lg border px-10 py-2.5 text-sm" /></div></label>}
              <label className="block"><span className="text-xs font-medium">Email</span><div className="relative mt-1"><Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" /><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-lg border px-10 py-2.5 text-sm" /></div></label>
              {!isLogin && <label className="block"><span className="text-xs font-medium">Phone <span className="font-normal text-gray-400">(optional)</span></span><div className="relative mt-1"><Phone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" /><input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+254700000000" className="w-full rounded-lg border px-10 py-2.5 text-sm" /></div></label>}
              <label className="block"><span className="text-xs font-medium">Password</span><div className="relative mt-1"><Lock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" /><input required minLength={8} type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-lg border px-10 py-2.5 text-sm" /></div></label>
              {error && <p className="rounded-lg bg-red-50 p-2.5 text-xs text-red-600">{error}</p>}
              <button disabled={submitting} className="btn-luxury w-full py-3 disabled:opacity-60"><span>{submitting ? 'Please wait…' : isLogin ? 'Sign In' : 'Create Account'} <ArrowRight className="ml-1 inline h-4 w-4" /></span></button>
            </form>
            <p className="mt-4 text-center text-xs text-gray-500">{isLogin ? 'New customer?' : 'Already have an account?'}{' '}<button type="button" onClick={() => switchMode(isLogin ? 'register' : 'login')} className="font-medium text-[#C89B3C] hover:underline">{isLogin ? 'Sign up' : 'Sign in'}</button></p>
          </div>
          <div className="relative hidden min-h-0 max-w-xl flex-1 items-center justify-center text-white xl:flex">
            <div className="absolute h-72 w-72 rounded-full bg-[#C89B3C]/10 blur-3xl" />
            <div className="relative w-full max-w-lg animate-float">
              <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#C89B3C]">Spaces with soul</p>
              <h2 className="mb-3 font-serif text-4xl font-semibold leading-tight">Make room for<br /><span className="gold-shimmer">beautiful living.</span></h2>
              <p className="mb-3 max-w-sm text-sm text-gray-400">Discover timeless pieces designed to make every room feel like home.</p>
              <svg viewBox="0 0 520 330" role="img" aria-label="Illustration of a luxury sofa and lamp" className="w-full drop-shadow-2xl">
                <ellipse cx="260" cy="292" rx="205" ry="18" fill="#C89B3C" opacity="0.18" /><path d="M118 180c0-35 28-63 63-63h158c35 0 63 28 63 63v65H118v-65Z" fill="#D8B56A" /><path d="M105 179h35v82h-35c-15 0-27-12-27-27v-28c0-15 12-27 27-27Zm310 0h-35v82h35c15 0 27-12 27-27v-28c0-15-12-27-27-27Z" fill="#A07828" /><rect x="135" y="188" width="250" height="70" rx="18" fill="#B88932" /><path d="M142 238h236v27H142z" fill="#8C6422" /><rect x="151" y="135" width="104" height="68" rx="16" fill="#E8C060" /><rect x="269" y="135" width="104" height="68" rx="16" fill="#E8C060" /><path d="M137 258h22l-7 35h-22l7-35Zm224 0h22l7 35h-22l-7-35Z" fill="#6D4A17" /><path d="M410 105v139" stroke="#E8C060" strokeWidth="6" strokeLinecap="round" /><path d="M377 107h66l-12-38h-42l-12 38Z" fill="#C89B3C" /><circle cx="410" cy="59" r="8" fill="#E8C060" /><circle cx="91" cy="103" r="5" fill="#E8C060" className="animate-pulse" /><circle cx="449" cy="180" r="4" fill="#E8C060" className="animate-pulse" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <footer className="shrink-0 border-t border-white/10 px-4 py-2 text-[10px] text-gray-500"><div className="mx-auto flex max-w-md items-center justify-between gap-4"><Link href="/" className="font-serif text-sm text-[#C89B3C] transition-colors hover:text-white">Steve JNR</Link><span>© 2026 Steve JNR Furnitures</span></div></footer>
    </main>
  );
}
