'use client';

import { useEffect, useState } from 'react';
import { Edit, Filter, Image as ImageIcon, Loader2, Plus, Search, Trash2 } from 'lucide-react';
import { apiDelete, apiGetPage, apiPatch, apiPost, type ApiMeta } from '@/lib/api';
import type { Product } from '@/lib/types';
import { AdminModal, ConfirmModal, ModalButton } from '@/components/admin/admin-modal';
import { AdminTableSkeleton } from '@/components/admin/admin-loading';
import { AdminPagination } from '@/components/admin/admin-pagination';
import { useToast } from '@/hooks/use-toast';

type ProductForm = {
  name: string;
  description: string;
  price: string;
  stockCount: string;
  sku: string;
  brand: string;
  material: string;
  category: string;
  image: string;
};

const emptyForm: ProductForm = {
  name: '',
  description: '',
  price: '',
  stockCount: '0',
  sku: '',
  brand: 'Steve JNR',
  material: 'Solid Wood',
  category: '',
  image: '',
};

const PRESET_IMAGES = [
  { label: 'Living Room', url: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg' },
  { label: 'Bedroom', url: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg' },
  { label: 'Dining', url: 'https://images.pexels.com/photos/667829/pexels-photo-667829.jpeg' },
  { label: 'Office', url: 'https://images.pexels.com/photos/3757132/pexels-photo-3757132.jpeg' },
];

export default function AdminProductsPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [meta, setMeta] = useState<ApiMeta>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [editing, setEditing] = useState<Product | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const result = await apiGetPage<Product[]>(`/admin/products?page=${page}&limit=12${search ? `&q=${encodeURIComponent(search)}` : ''}`);
      setProducts(result.data);
      setMeta(result.meta);
    } catch (error) {
      toast({ title: 'Could not load products', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, [page, search]);
  useEffect(() => { setPage(1); }, [search]);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyForm, sku: `SKU-${Date.now()}`, category: products[0]?.category || 'living-room' });
    setFormOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      stockCount: String(product.stockCount),
      sku: product.sku || '',
      brand: product.brand,
      material: product.material,
      category: product.category,
      image: product.images?.[0] || '',
    });
    setFormOpen(true);
  };

  const closeForm = () => {
    setEditing(null);
    setForm(emptyForm);
    setFormOpen(false);
  };

  const update = (key: keyof ProductForm, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const price = Number(form.price);
    const stockCount = Number(form.stockCount);
    if (!form.name.trim() || !Number.isFinite(price) || price < 0 || !Number.isInteger(stockCount) || stockCount < 0) {
      toast({ title: 'Check the product fields', description: 'Name, price, and stock are required.', variant: 'destructive' });
      return;
    }
    setSaving(true);
    try {
      const imagesPayload = form.image.trim() ? [form.image.trim()] : [];
      if (editing) {
        await apiPatch(`/admin/products/${editing.id}`, {
          name: form.name.trim(),
          description: form.description,
          price,
          stockCount,
          brand: form.brand,
          material: form.material,
          category: form.category,
          images: imagesPayload,
        });
      } else {
        const { image, ...cleanForm } = form;
        await apiPost('/admin/products', {
          ...cleanForm,
          name: form.name.trim(),
          price,
          stockCount,
          sku: form.sku || `SKU-${Date.now()}`,
          images: imagesPayload,
        });
      }
      toast({ title: editing ? 'Product updated' : 'Product created', description: `${form.name} is saved.` });
      closeForm();
      await load();
    } catch (error) {
      toast({ title: 'Could not save product', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await apiDelete(`/admin/products/${deleteTarget.id}`);
      toast({ title: 'Product archived' });
      setDeleteTarget(null);
      await load();
    } catch (error) {
      toast({ title: 'Could not archive product', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-serif text-3xl font-bold">Products</h1>
        <button onClick={openCreate} className="btn-luxury">
          <span className="flex items-center gap-2"><Plus className="h-4 w-4" /> Add Product</span>
        </button>
      </div>

      <div className="mb-6 flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            className="w-full rounded-lg border border-gray-200 py-3 pl-12 pr-4 focus:border-[#C89B3C] focus:outline-none"
          />
        </div>
        <button type="button" className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 hover:bg-gray-50">
          <Filter className="h-4 w-4" /> Filter
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        {loading ? (
          <AdminTableSkeleton columns={6} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-gray-50">
                <tr>
                  {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((heading) => (
                    <th key={heading} className="p-4 text-left text-sm font-medium text-gray-500">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const fallbackImage = 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg';
                  const displayImage = product.images?.[0] || fallbackImage;
                  return (
                    <tr key={product.id} className="border-b hover:bg-gray-50">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={displayImage}
                            alt={product.name}
                            className="h-12 w-12 rounded-lg object-cover border border-gray-100 bg-gray-50"
                            onError={(e) => { (e.target as HTMLImageElement).src = fallbackImage; }}
                          />
                          <div>
                            <p className="max-w-[220px] truncate text-sm font-medium">{product.name}</p>
                            <p className="text-xs text-gray-500">{product.brand}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-sm capitalize">{product.category.replace(/-/g, ' ')}</td>
                      <td className="p-4 text-sm font-semibold">KSh {Number(product.price).toLocaleString()}</td>
                      <td className="p-4 text-sm">{product.stockCount}</td>
                      <td className="p-4">
                        <span className={`rounded px-2 py-1 text-xs font-medium ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {product.inStock ? 'Active' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => openEdit(product)} className="rounded-lg p-2 hover:bg-gray-100" aria-label="Edit product">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button onClick={() => setDeleteTarget(product)} className="rounded-lg p-2 text-red-500 hover:bg-red-50" aria-label="Delete product">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {products.length === 0 && <p className="p-6 text-sm text-gray-500">No products found.</p>}
          </div>
        )}
        <AdminPagination page={page} totalPages={meta.totalPages ?? 1} onChange={setPage} />
      </div>

      <AdminModal
        open={formOpen}
        title={editing ? 'Edit product' : 'Add product'}
        description="Configure product details and upload product image URL."
        busy={saving}
        onClose={closeForm}
        footer={
          <>
            <ModalButton onClick={closeForm} disabled={saving}>Cancel</ModalButton>
            <ModalButton type="submit" form="product-form" variant="primary" disabled={saving}>
              {saving ? <><Loader2 className="mr-2 inline h-4 w-4 animate-spin" /> Saving</> : 'Save product'}
            </ModalButton>
          </>
        }
      >
        <form id="product-form" onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" value={form.name} onChange={(value) => update('name', value)} required />
          <Field label="SKU" value={form.sku} onChange={(value) => update('sku', value)} disabled={Boolean(editing)} />
          <Field label="Price (KSh)" type="number" value={form.price} onChange={(value) => update('price', value)} required />
          <Field label="Stock quantity" type="number" value={form.stockCount} onChange={(value) => update('stockCount', value)} required />
          <Field label="Brand" value={form.brand} onChange={(value) => update('brand', value)} required />
          <Field label="Material" value={form.material} onChange={(value) => update('material', value)} required />
          <Field label="Category slug" value={form.category} onChange={(value) => update('category', value)} required />
          
          <div className="sm:col-span-2">
            <span className="mb-1 block text-sm font-medium">Product Image URL</span>
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="https://images.pexels.com/..."
                value={form.image}
                onChange={(event) => update('image', event.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[#C89B3C] focus:outline-none"
              />
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs text-gray-500 flex items-center gap-1"><ImageIcon className="h-3 w-3" /> Quick Presets:</span>
              {PRESET_IMAGES.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => update('image', preset.url)}
                  className="rounded border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs text-gray-700 hover:bg-gray-100"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            {form.image.trim() && (
              <div className="mt-3 flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50 p-2">
                <img
                  src={form.image.trim()}
                  alt="Preview"
                  className="h-16 w-16 rounded-md object-cover border border-gray-200"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg'; }}
                />
                <span className="text-xs text-gray-500">Image Preview</span>
              </div>
            )}
          </div>

          <label className="sm:col-span-2">
            <span className="mb-1 block text-sm font-medium">Description</span>
            <textarea
              value={form.description}
              onChange={(event) => update('description', event.target.value)}
              rows={3}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[#C89B3C] focus:outline-none"
            />
          </label>
        </form>
      </AdminModal>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Archive product?"
        message={`This will remove ${deleteTarget?.name ?? 'the product'} from active inventory.`}
        busy={saving}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => void remove()}
      />
    </div>
  );
}

function Field({ label, value, onChange, type = 'text', required = false, disabled = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; required?: boolean; disabled?: boolean }) {
  return (
    <label>
      <span className="mb-1 block text-sm font-medium">{label}</span>
      <input
        type={type}
        required={required}
        disabled={disabled}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:bg-gray-100 focus:border-[#C89B3C] focus:outline-none"
      />
    </label>
  );
}
