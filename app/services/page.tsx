'use client';

import { SectionHeading } from '@/components/section-heading';
import { services } from '@/lib/data';
import { Palette, Hammer, Wrench, Building2, Briefcase, Sparkles, Truck, Package, Check, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const iconMap: Record<string, any> = { Palette, Hammer, Wrench, Building2, Briefcase, Sparkles, Truck, Package };

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <img src="https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg" alt="Services" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-[#C89B3C] uppercase tracking-[0.3em] text-sm mb-3">What We Offer</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold">Our Services</h1>
          <p className="text-gray-200 mt-4 max-w-2xl mx-auto">From interior design to custom furniture, we provide end-to-end solutions for your space.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Palette;
              return (
                <div key={service.id} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[16/10] overflow-hidden img-hover-zoom">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <div className="w-12 h-12 rounded-full bg-[#C89B3C]/10 group-hover:bg-[#C89B3C] flex items-center justify-center mb-4 transition-colors">
                      <Icon className="w-6 h-6 text-[#C89B3C] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                    <ul className="space-y-1.5 mb-4">
                      {service.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <Check className="w-4 h-4 text-[#C89B3C] shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact" className="text-[#C89B3C] text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#111111] text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <SectionHeading label="Get Started" title="Ready to Transform Your Space?" light />
          <p className="text-gray-400 mb-8">Book a free consultation with our design team and let us bring your vision to life.</p>
          <Link href="/contact" className="btn-luxury inline-block"><span>Book a Consultation</span></Link>
        </div>
      </section>
    </div>
  );
}
