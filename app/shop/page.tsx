'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, Grid, List, X, ChevronDown } from 'lucide-react';
import { ProductCard } from '@/components/product/product-card';
import { QuickView } from '@/components/product/quick-view';
import { products, allCategories } from '@/lib/data';
import { Product } from '@/lib/types';
import Link from 'next/link';

export default function ShopPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const [category, setCategory] = useState(initialCategory);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 6000]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [page, setPage] = useState(1);

  const materials = Array.from(new Set(products.map((product) => product.material))).filter(Boolean).sort();
  const colors = Array.from(new Set(products.flatMap((product) => product.colors))).filter(Boolean).sort();
  const brands = Array.from(new Set(products.map((product) => product.brand))).filter(Boolean).sort();

  const filtered = useMemo(() => {
    let result = [...products];
    if (category) result = result.filter((p) => p.category === category);
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (selectedMaterials.length) result = result.filter((p) => selectedMaterials.includes(p.material));
    if (selectedColors.length) result = result.filter((p) => p.colors.some((c) => selectedColors.includes(c)) || selectedColors.includes(p.color));
    if (selectedBrands.length) result = result.filter((p) => selectedBrands.includes(p.brand));
    if (inStockOnly) result = result.filter((p) => p.inStock);

    switch (sortBy) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'newest': result.sort((a, b) => Number(b.isNew) - Number(a.isNew)); break;
      default: result.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }
    return result;
  }, [products.length, category, priceRange, selectedMaterials, selectedColors, selectedBrands, inStockOnly, sortBy]);

  const perPage = 12;
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const toggleArray = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  const resetFilters = () => {
    setCategory('');
    setPriceRange([0, 6000]);
    setSelectedMaterials([]);
    setSelectedColors([]);
    setSelectedBrands([]);
    setInStockOnly(false);
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h4 className="font-medium mb-3 text-sm uppercase tracking-wider">Categories</h4>
        <div className="space-y-2">
          <button
            onClick={() => setCategory('')}
            className={`block w-full text-left text-sm py-1.5 px-2 rounded transition-colors ${!category ? 'bg-[#C89B3C] text-white' : 'hover:bg-gray-100'}`}
          >
            All Products
          </button>
          {allCategories.filter((c) => c.slug !== 'sale').map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.slug)}
              className={`block w-full text-left text-sm py-1.5 px-2 rounded transition-colors ${category === cat.slug ? 'bg-[#C89B3C] text-white' : 'hover:bg-gray-100'}`}
            >
              {cat.name} <span className="text-xs opacity-60">({cat.productCount})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h4 className="font-medium mb-3 text-sm uppercase tracking-wider">Price Range</h4>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">KSh {priceRange[0]}</span>
          <span className="text-gray-400">—</span>
          <span className="text-sm">KSh {priceRange[1]}</span>
        </div>
        <input
          type="range"
          min={0}
          max={6000}
          step={100}
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
          className="w-full"
        />
      </div>

      {/* Materials */}
      <div>
        <h4 className="font-medium mb-3 text-sm uppercase tracking-wider">Material</h4>
        <div className="space-y-1.5">
          {materials.map((m) => (
            <label key={m} className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={selectedMaterials.includes(m)}
                onChange={() => setSelectedMaterials(toggleArray(selectedMaterials, m))}
                className="rounded border-gray-300 text-[#C89B3C] focus:ring-[#C89B3C]"
              />
              {m}
            </label>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h4 className="font-medium mb-3 text-sm uppercase tracking-wider">Color</h4>
        <div className="flex flex-wrap gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedColors(toggleArray(selectedColors, c))}
              className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${selectedColors.includes(c) ? 'bg-[#111111] text-white border-[#111111]' : 'border-gray-200 hover:border-[#C89B3C]'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h4 className="font-medium mb-3 text-sm uppercase tracking-wider">Brand</h4>
        <div className="space-y-1.5">
          {brands.map((b) => (
            <label key={b} className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={selectedBrands.includes(b)}
                onChange={() => setSelectedBrands(toggleArray(selectedBrands, b))}
                className="rounded border-gray-300 text-[#C89B3C] focus:ring-[#C89B3C]"
              />
              {b}
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h4 className="font-medium mb-3 text-sm uppercase tracking-wider">Availability</h4>
        <label className="flex items-center gap-2 cursor-pointer text-sm">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="rounded border-gray-300 text-[#C89B3C] focus:ring-[#C89B3C]"
          />
          In Stock Only
        </label>
      </div>

      <button onClick={resetFilters} className="w-full py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-colors">
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Banner */}
      <div className="bg-[#111111] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[#C89B3C] uppercase tracking-[0.3em] text-sm mb-3">Our Collection</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold">
            {category ? allCategories.find((c) => c.slug === category)?.name : 'All Products'}
          </h1>
          <p className="text-gray-400 mt-3">{filtered.length} products available</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#C89B3C]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#C89B3C]">Shop</Link>
          {category && (
            <>
              <span>/</span>
              <span className="text-[#111111]">{allCategories.find((c) => c.slug === category)?.name}</span>
            </>
          )}
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28">
              <FilterContent />
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b">
              <button
                onClick={() => setShowFilters(true)}
                className="lg:hidden flex items-center gap-2 text-sm font-medium"
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
              <p className="text-sm text-gray-500 hidden lg:block">
                Showing {paginated.length} of {filtered.length} products
              </p>
              <div className="flex items-center gap-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#C89B3C]"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <div className="hidden md:flex border border-gray-200 rounded-lg overflow-hidden">
                  <button onClick={() => setView('grid')} className={`p-2 ${view === 'grid' ? 'bg-[#111111] text-white' : ''}`}>
                    <Grid className="w-4 h-4" />
                  </button>
                  <button onClick={() => setView('list')} className={`p-2 ${view === 'list' ? 'bg-[#111111] text-white' : ''}`}>
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Products */}
            {paginated.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 mb-4">No products match your filters.</p>
                <button onClick={resetFilters} className="text-[#C89B3C] hover:underline">Reset Filters</button>
              </div>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {paginated.map((p) => (
                  <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {paginated.map((p) => (
                  <div key={p.id} className="flex gap-4 p-4 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
                    <Link href={`/product/${p.slug}`} className="w-32 h-32 rounded-lg overflow-hidden bg-gray-100 shrink-0 img-hover-zoom">
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1">
                      <p className="text-xs uppercase tracking-wider text-gray-400">{p.brand}</p>
                      <Link href={`/product/${p.slug}`}>
                        <h3 className="font-serif text-lg font-semibold hover:text-[#C89B3C] transition-colors">{p.name}</h3>
                      </Link>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{p.description}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-[#C89B3C] font-semibold">KSh {p.price.toLocaleString()}</span>
                        <span className="text-xs text-gray-500">{p.material}</span>
                      </div>
                    </div>
                    <ProductCard product={p} onQuickView={setQuickViewProduct} />
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-gray-200 rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }).slice(0, 6).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-10 h-10 rounded-lg text-sm ${page === i + 1 ? 'bg-[#C89B3C] text-white' : 'border border-gray-200 hover:bg-gray-50'}`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border border-gray-200 rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute top-0 left-0 bottom-0 w-80 max-w-full bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-xl font-semibold">Filters</h3>
              <button onClick={() => setShowFilters(false)}><X className="w-5 h-5" /></button>
            </div>
            <FilterContent />
          </div>
        </div>
      )}

      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
