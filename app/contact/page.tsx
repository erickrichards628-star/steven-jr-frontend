'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageCircle, Send, Building } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiGet, apiPost } from '@/lib/api';

interface StoreInfo { storeName?: string; contactEmail?: string; contactPhone?: string; contactAddress?: string; contactHours?: string; whatsapp?: string; branches?: Array<{ name: string; address: string; phone: string; hours: string }> }

export default function ContactPage() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [storeInfo, setStoreInfo] = useState<StoreInfo>({});

  useEffect(() => { void apiGet<StoreInfo>('/store/info').then(setStoreInfo).catch(() => undefined); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiPost('/contact/messages', form);
      toast({ title: 'Message sent!', description: 'We\'ll get back to you within 24 hours.' });
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      toast({ title: 'Unable to send message', description: error instanceof Error ? error.message : 'Please try again.' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#111111] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[#C89B3C] uppercase tracking-[0.3em] text-sm mb-3">Get in Touch</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold">Contact Us</h1>
          <p className="text-gray-400 mt-3">We're here to help you create the perfect space.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Subject</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]"
                >
                  <option value="">Select a subject</option>
                  <option>General Inquiry</option>
                  <option>Product Question</option>
                  <option>Custom Order</option>
                  <option>Interior Design Consultation</option>
                  <option>Bulk/Corporate Order</option>
                  <option>Support</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C] resize-none"
                />
              </div>
              <button type="submit" className="btn-luxury w-full">
                <span className="flex items-center justify-center gap-2"><Send className="w-4 h-4" /> Send Message</span>
              </button>
            </form>
          </div>

          {/* Info */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-6">Contact Information</h2>
            <div className="space-y-4 mb-8">
              {[
                { icon: Mail, label: 'Email', value: storeInfo.contactEmail ?? '', sub: '' },
                { icon: Phone, label: 'Phone', value: storeInfo.contactPhone ?? '', sub: '' },
                { icon: MapPin, label: 'Address', value: storeInfo.contactAddress ?? '', sub: '' },
                { icon: Clock, label: 'Hours', value: storeInfo.contactHours ?? '', sub: '' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-[#C89B3C]/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#C89B3C]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <p className="font-medium">{item.value}</p>
                    {item.sub && <p className="text-sm text-gray-500">{item.sub}</p>}
                  </div>
                </div>
              ))}
            </div>

            {storeInfo.whatsapp && <a
              href={`https://wa.me/${storeInfo.whatsapp}`}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-3 p-4 bg-[#25D366] text-white rounded-xl hover:bg-[#1da851] transition-colors"
            >
              <MessageCircle className="w-6 h-6" />
              <div>
                <p className="font-medium">Chat on WhatsApp</p>
                <p className="text-sm text-white/80">Quick responses, 9AM-7PM</p>
              </div>
            </a>}
          </div>
        </div>
      </section>

      {/* Branches */}
      {storeInfo.branches && storeInfo.branches.length > 0 && <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">Our Branches</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {storeInfo.branches.map((branch) => (
              <div key={branch.name} className="bg-white p-6 rounded-2xl">
                <div className="w-12 h-12 rounded-full bg-[#C89B3C]/10 flex items-center justify-center mb-4">
                  <Building className="w-6 h-6 text-[#C89B3C]" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">{branch.name}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#C89B3C]" /> {branch.address}</p>
                  <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#C89B3C]" /> {branch.phone}</p>
                  <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#C89B3C]" /> {branch.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>}

      {/* Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-[16/6] flex items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
            <div className="relative text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#C89B3C] flex items-center justify-center animate-float">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              {storeInfo.contactAddress && <p className="font-serif text-2xl font-semibold">{storeInfo.contactAddress}</p>}
              {storeInfo.storeName && <p className="text-gray-500 mt-1">{storeInfo.storeName}</p>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
