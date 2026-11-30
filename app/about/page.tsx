'use client';

import { SectionHeading } from '@/components/section-heading';
import { team, achievements, coreValues, stats } from '@/lib/data';
import { Award, Leaf, Heart, Sparkles, Handshake, Users, Target, Eye, Check } from 'lucide-react';

const iconMap: Record<string, any> = { Award, Leaf, Heart, Sparkles, Handshake, Users };

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <img src="https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg" alt="About" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-[#C89B3C] uppercase tracking-[0.3em] text-sm mb-3">Our Story</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold">About Steve JNR</h1>
          <p className="text-gray-200 mt-4 max-w-2xl mx-auto">Crafting luxury furniture and creating beautiful spaces since 2011.</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-label">Our Journey</p>
            <h2 className="section-title text-3xl md:text-4xl font-bold mb-6">From a Small Workshop to East Africa's Premier Furniture House</h2>
            <div className="space-y-4 text-gray-600">
              <p>Steve JNR Furnitures began in 2011 with a simple mission: to bring world-class, handcrafted furniture to East Africa. What started as a small workshop in Nairobi has grown into the region's most trusted name in luxury furniture.</p>
              <p>Today, we serve customers across Kenya, Uganda, Tanzania, and Rwanda, with a collection that spans residential, commercial, and hospitality spaces. Every piece we create is a testament to our commitment to quality, craftsmanship, and timeless design.</p>
              <p>Our team of master artisans, designers, and craftspeople work together to create furniture that doesn't just fill a space — it transforms it. We believe that great furniture tells a story, and we're honored to be part of yours.</p>
            </div>
          </div>
          <div className="relative">
            <img src="https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg" alt="Workshop" className="rounded-2xl w-full h-[500px] object-cover" />
            <div className="absolute -bottom-6 -left-6 bg-[#C89B3C] text-white p-6 rounded-xl shadow-xl hidden md:block">
              <p className="font-serif text-4xl font-bold">15+</p>
              <p className="text-sm">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl">
            <div className="w-14 h-14 rounded-full bg-[#C89B3C]/10 flex items-center justify-center mb-4">
              <Target className="w-7 h-7 text-[#C89B3C]" />
            </div>
            <h3 className="font-serif text-2xl font-bold mb-3">Our Mission</h3>
            <p className="text-gray-600">To create exceptional, handcrafted furniture that enhances the beauty and comfort of every space, while supporting local artisans and sustainable practices across East Africa.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl">
            <div className="w-14 h-14 rounded-full bg-[#C89B3C]/10 flex items-center justify-center mb-4">
              <Eye className="w-7 h-7 text-[#C89B3C]" />
            </div>
            <h3 className="font-serif text-2xl font-bold mb-3">Our Vision</h3>
            <p className="text-gray-600">To be Africa's most loved furniture brand, recognized globally for our craftsmanship, design innovation, and commitment to sustainable luxury.</p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading label="What We Stand For" title="Our Core Values" subtitle="The principles that guide everything we do." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, i) => {
              const Icon = iconMap[value.icon] || Award;
              return (
                <div key={i} className="p-6 border border-gray-100 rounded-2xl hover:shadow-lg transition-shadow group">
                  <div className="w-14 h-14 rounded-full bg-[#F5F5F5] group-hover:bg-[#C89B3C] flex items-center justify-center mb-4 transition-colors">
                    <Icon className="w-7 h-7 text-[#C89B3C] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#111111] text-white">
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeading label="Our Journey" title="Milestones & Achievements" light />
          <div className="space-y-8">
            {achievements.map((item, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="shrink-0">
                  <div className="w-16 h-16 rounded-full bg-[#C89B3C] flex items-center justify-center font-serif text-lg font-bold group-hover:scale-110 transition-transform">
                    {item.year.slice(-2)}
                  </div>
                  {i < achievements.length - 1 && <div className="w-0.5 h-16 bg-[#C89B3C]/30 mx-auto mt-2" />}
                </div>
                <div className="pt-4">
                  <p className="text-[#C89B3C] text-sm font-medium mb-1">{item.year}</p>
                  <h3 className="font-serif text-xl font-semibold mb-1">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <p className="font-serif text-5xl font-bold gold-shimmer mb-2">{stat.value.toLocaleString()}{stat.suffix}</p>
                <p className="text-gray-500 uppercase tracking-wider text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading label="Meet the Team" title="The People Behind Steve JNR" subtitle="A passionate team dedicated to creating beautiful spaces." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.id} className="bg-white p-6 rounded-2xl text-center group hover:shadow-lg transition-shadow">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 ring-4 ring-[#C89B3C]/20 group-hover:ring-[#C89B3C] transition-all">
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-xl font-semibold">{member.name}</h3>
                <p className="text-[#C89B3C] text-sm mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory placeholder */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading label="Where Magic Happens" title="Our Workshop" subtitle="Every piece is crafted with precision and care in our Nairobi workshop." />
          <div className="grid md:grid-cols-3 gap-4">
            {[
              'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg',
              'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg',
              'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
            ].map((img, i) => (
              <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden img-hover-zoom">
                <img src={img} alt={`Workshop ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
