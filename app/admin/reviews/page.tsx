'use client';

import { useEffect, useState } from 'react';
import { Star, ThumbsUp, Check, X } from 'lucide-react';
import { apiGet, apiPatch } from '@/lib/api';
import { AdminLoading } from '@/components/admin/admin-loading';
import { useToast } from '@/hooks/use-toast';

interface Review { id: string; author: string; avatar?: string; rating: number; title: string; comment: string; verified: boolean; helpful: number; status: string; product?: { name: string } }

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true); const { toast } = useToast();
  const load = () => { void apiGet<Review[]>('/admin/reviews').then(setReviews).catch((error) => { setReviews([]); toast({ title: 'Could not load reviews', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' }); }).finally(() => setLoading(false)); };
  useEffect(load, []);
  const moderate = async (id: string, status: 'APPROVED' | 'REJECTED') => { try { await apiPatch(`/admin/reviews/${id}/moderate`, { status }); toast({ title: `Review ${status.toLowerCase()}` }); load(); } catch (error) { toast({ title: 'Could not moderate review', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' }); } };
  if (loading) return <AdminLoading label="Loading reviews…" />;
  return <div><h1 className="font-serif text-3xl font-bold mb-6">Reviews Management</h1><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{reviews.map((review) => <div key={review.id} className="bg-white p-5 rounded-2xl border border-gray-100"><div className="flex items-start justify-between mb-3"><div className="flex items-center gap-3"><img src={review.avatar || ''} alt={review.author} className="w-10 h-10 rounded-full" /><div><p className="text-sm font-medium">{review.author}</p>{review.verified && <span className="text-xs text-green-600">Verified</span>}</div></div><div className="flex">{[1, 2, 3, 4, 5].map((star) => <Star key={star} className={`w-3 h-3 ${star <= review.rating ? 'fill-[#C89B3C] text-[#C89B3C]' : 'text-gray-300'}`} />)}</div></div><p className="text-xs text-gray-400 mb-1">{review.product?.name || 'Product review'} · {review.status}</p><p className="text-sm font-medium mb-1">{review.title}</p><p className="text-sm text-gray-600 mb-3 line-clamp-2">{review.comment}</p><div className="flex items-center justify-between pt-3 border-t"><span className="text-xs text-gray-400 flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {review.helpful}</span><div className="flex gap-2"><button onClick={() => void moderate(review.id, 'APPROVED')} className="p-1.5 text-green-600 hover:bg-green-50 rounded"><Check className="w-4 h-4" /></button><button onClick={() => void moderate(review.id, 'REJECTED')} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><X className="w-4 h-4" /></button></div></div></div>)}</div>{reviews.length === 0 && <p className="text-sm text-gray-500">No reviews found.</p>}</div>;
}
