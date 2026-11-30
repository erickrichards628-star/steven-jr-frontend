'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Star, Quote, Award, Leaf, Heart, Sparkles, Truck, Shield, Headphones, ChevronRight } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { ProductCard } from '@/components/product/product-card';
import { QuickView } from '@/components/product/quick-view';
import { products, allCategories, testimonials, stats, brandsList, blogPosts, allFAQs, services, projects, allPromotions, storeInfo } from '@/lib/data';
import { Product } from '@/lib/types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [counters, setCounters] = useState(stats.map((s) => s.value));
  const [mounted, setMounted] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);
  const newProducts = products.filter((p) => p.isNew).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const onSaleProducts = products.filter((p) => p.isOnSale).slice(0, 8);
  const sale = allPromotions.find((promotion) => promotion.active);
  const heroImage = products[0]?.images[0];
  const inspirationImage = products[1]?.images[0] ?? heroImage;

  // Animated counters — only after mount to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
    setCounters(stats.map(() => 0));
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        stats.forEach((stat, i) => {
          let current = 0;
          const increment = stat.value / 50;
          const timer = setInterval(() => {
            current += increment;
            if (current >= stat.value) {
              current = stat.value;
              clearInterval(timer);
            }
            setCounters((prev) => {
              const next = [...prev];
              next[i] = Math.floor(current);
              return next;
            });
          }, 30);
        });
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [stats.length]);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage ?? ''}
            alt="Luxury furniture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl px-4 page-transition">
          <p className="text-[#C89B3C] uppercase tracking-[0.4em] text-sm mb-6 animate-fade-in-up">Luxury Furniture Collection</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Elevate Your Space<br />
            <span className="gold-shimmer">With Timeless Elegance</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Discover handcrafted furniture that blends luxury, comfort, and modern design. Curated for those who appreciate the finer things in life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link href="/shop" className="btn-luxury group">
              <span className="flex items-center gap-2">
                Explore Collection
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link href="/services" className="px-8 py-4 border-2 border-white/30 text-white font-medium tracking-widest uppercase text-xs hover:bg-white hover:text-[#111111] transition-all duration-300">
              Our Services
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-1.5">
            <div className="w-1 h-2 bg-white/70 rounded-full" />
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-[#111111] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: 'Free Delivery', desc: 'On orders over KSh 1,000' },
            { icon: Shield, title: '5-Year Warranty', desc: 'On all furniture' },
            { icon: Headphones, title: '24/7 Support', desc: 'Dedicated service' },
            { icon: Award, title: 'Quality Guaranteed', desc: 'Premium materials' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#C89B3C]/20 flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-[#C89B3C]" />
              </div>
              <div>
                <h4 className="font-medium text-sm">{item.title}</h4>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            label="Browse by Category"
            title="Explore Our Collections"
            subtitle="From living rooms to luxury suites, find the perfect piece for every space."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {allCategories.slice(0, 8).map((cat, i) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.slug}`}
                className="group relative aspect-[3/4] rounded-xl overflow-hidden img-hover-zoom"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <h3 className="font-serif text-xl font-semibold mb-1 group-hover:text-[#C89B3C] transition-colors">{cat.name}</h3>
                  <p className="text-xs text-gray-300 mb-2">{cat.productCount} products</p>
                  <span className="text-xs uppercase tracking-wider text-[#C89B3C] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Shop Now <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            label="Curated Selection"
            title="Featured Products"
            subtitle="Handpicked pieces that represent the pinnacle of our craftsmanship."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/shop" className="btn-luxury inline-block">
              <span>View All Products</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Luxury inspiration banner */}
      <section className="relative h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={inspirationImage ?? ''} alt="Luxury living" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-white">
          <div className="max-w-xl">
            <p className="text-[#C89B3C] uppercase tracking-[0.3em] text-sm mb-4">Luxury Living</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Design Your Dream Space</h2>
            <p className="text-gray-200 mb-8 text-lg">Our interior design team creates personalized spaces that reflect your style. From concept to completion, we bring your vision to life.</p>
            <Link href="/services" className="btn-luxury">
              <span>Start Your Project</span>
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals & Best Sellers */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading label="Just Arrived" title="New Arrivals" center={false} />
              <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 4000 }}
                pagination={{ clickable: true }}
                spaceBetween={16}
                slidesPerView={2}
                className="!pb-12"
              >
                {newProducts.map((p) => (
                  <SwiperSlide key={p.id}>
                    <ProductCard product={p} onQuickView={setQuickViewProduct} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div>
              <SectionHeading label="Customer Favorites" title="Best Sellers" center={false} />
              <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 5000 }}
                pagination={{ clickable: true }}
                spaceBetween={16}
                slidesPerView={2}
                className="!pb-12"
              >
                {bestSellers.map((p) => (
                  <SwiperSlide key={p.id}>
                    <ProductCard product={p} onQuickView={setQuickViewProduct} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>

      {/* Sale section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-[#111111] to-[#1a1a1a] rounded-2xl p-8 md:p-12 mb-10 text-center text-white">
            <p className="text-[#C89B3C] uppercase tracking-[0.3em] text-sm mb-3">Limited Time</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-3">{sale ? sale.title : 'Explore Our Collection'}</h2>
            {sale && <p className="text-gray-300 mb-6">Use code <span className="text-[#C89B3C] font-bold">{sale.code}</span> at checkout</p>}
            <Link href={sale ? '/shop?category=sale' : '/shop'} className="btn-luxury inline-block">
              <span>Shop the Sale</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {onSaleProducts.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section ref={statsRef} className="py-20 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="font-serif text-5xl md:text-6xl font-bold gold-shimmer mb-2">
                  {counters[i].toLocaleString()}{stat.suffix}
                </div>
                <p className="text-gray-400 uppercase tracking-wider text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            label="Why Steve JNR"
            title="The Steve JNR Difference"
            subtitle="We don't just sell furniture — we craft experiences that last a lifetime."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'Unmatched Quality', desc: 'Every piece is handcrafted by master artisans using premium, sustainably sourced materials.' },
              { icon: Sparkles, title: 'Timeless Design', desc: 'Our designs blend classic elegance with modern functionality, creating pieces that never go out of style.' },
              { icon: Heart, title: 'Customer First', desc: 'From consultation to delivery, we provide a white-glove experience that puts you first.' },
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#F5F5F5] group-hover:bg-[#C89B3C] flex items-center justify-center transition-all duration-500 group-hover:scale-110">
                  <item.icon className="w-8 h-8 text-[#C89B3C] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects preview */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            label="Our Work"
            title="Featured Projects"
            subtitle="See how we've transformed spaces for hotels, offices, and luxury homes."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {projects.slice(0, 4).map((proj) => (
              <Link key={proj.id} href="/projects" className="group relative aspect-[3/4] rounded-xl overflow-hidden img-hover-zoom">
                <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 p-5 text-white">
                  <p className="text-xs text-[#C89B3C] uppercase tracking-wider mb-1">{proj.category}</p>
                  <h3 className="font-serif text-xl font-semibold group-hover:text-[#C89B3C] transition-colors">{proj.title}</h3>
                  <p className="text-xs text-gray-300">{proj.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            label="Testimonials"
            title="What Our Clients Say"
            subtitle="Don't just take our word for it — hear from the people who matter most."
          />
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5000 }}
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            className="!pb-12"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="bg-white p-8 rounded-xl border border-gray-100 h-full flex flex-col">
                  <Quote className="w-10 h-10 text-[#C89B3C]/20 mb-4" />
                  <div className="flex mb-4">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-[#C89B3C] text-[#C89B3C]" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 flex-1 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <h4 className="font-semibold">{t.name}</h4>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Brands */}
      <section className="py-16 bg-[#F5F5F5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-gray-500 mb-8">Trusted Brands We Carry</p>
          <div className="overflow-hidden">
            <div className="flex gap-12 marquee-track">
              {[...brandsList, ...brandsList].map((brand, i) => (
                <div key={i} className="flex items-center gap-3 shrink-0">
                  <div className="w-12 h-12 rounded-full bg-[#111111] flex items-center justify-center">
                    <span className="text-[#C89B3C] font-serif text-xl font-bold">{brand.logo}</span>
                  </div>
                  <span className="font-serif text-xl font-semibold text-gray-700">{brand.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            label="Latest Articles"
            title="From Our Blog"
            subtitle="Design tips, buying guides, and inspiration from our team of experts."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                <div className="aspect-[16/10] rounded-xl overflow-hidden mb-4 img-hover-zoom">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <p className="text-xs text-[#C89B3C] uppercase tracking-wider mb-2">{post.category}</p>
                <h3 className="font-serif text-xl font-semibold mb-2 group-hover:text-[#C89B3C] transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{post.author}</span>
                  <span>•</span>
                  <span>{post.readTime} min read</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-3xl mx-auto px-4">
          <SectionHeading
            label="Quick Answers"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about our products and services."
          />
          <div className="space-y-3">
            {allFAQs.slice(0, 5).map((faq) => (
              <details key={faq.id} className="group bg-white rounded-xl border border-gray-100 overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                  <span className="font-medium pr-4">{faq.question}</span>
                  <ChevronRight className="w-5 h-5 text-[#C89B3C] shrink-0 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-5 pb-5 text-gray-600 text-sm">{faq.answer}</div>
              </details>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/faq" className="text-[#C89B3C] hover:underline font-medium">View All FAQs →</Link>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading label="Visit Us" title="Our Showroom" subtitle="Experience our collection in person at our flagship showroom." />
          <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-[16/6] flex items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
            <div className="relative text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#C89B3C] flex items-center justify-center animate-float">
                <span className="text-white text-2xl">📍</span>
              </div>
              {storeInfo.contactAddress && <p className="font-serif text-2xl font-semibold mb-2">{storeInfo.contactAddress}</p>}
              {storeInfo.contactHours && <p className="text-gray-500">{storeInfo.contactHours}</p>}
              <Link href="/contact" className="inline-block mt-4 text-[#C89B3C] hover:underline">Get Directions →</Link>
            </div>
          </div>
        </div>
      </section>

      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
}
