'use client';

import { Plus, MapPin, Edit, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiDelete, apiGet } from '@/lib/api';

interface Address {
  id: string;
  label: string;
  name: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);

  useEffect(() => {
    void apiGet<Address[]>('/addresses').then(setAddresses).catch(() => setAddresses([]));
  }, []);

  const remove = async (id: string) => {
    try {
      await apiDelete(`/addresses/${id}`);
      setAddresses((current) => current.filter((address) => address.id !== id));
    } catch {
      // Keep the server-backed list unchanged when the request fails.
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-3xl font-bold">Saved Addresses</h1>
        <button className="btn-luxury"><span className="flex items-center gap-2"><Plus className="w-4 h-4" /> Add New</span></button>
      </div>
      {addresses.length === 0 && <p className="text-sm text-gray-500">No saved addresses yet.</p>}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {addresses.map((addr) => (
          <div key={addr.id} className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#C89B3C]" />
                <span className="font-medium">{addr.label}</span>
                {addr.isDefault && <span className="text-xs bg-[#C89B3C]/10 text-[#C89B3C] px-2 py-0.5 rounded">Default</span>}
              </div>
            </div>
            <p className="font-medium text-sm">{addr.name}</p>
            <p className="text-sm text-gray-500">{addr.address}</p>
            <p className="text-sm text-gray-500">{addr.city}, {addr.country}</p>
            <p className="text-sm text-gray-500 mt-1">{addr.phone}</p>
            <div className="flex gap-2 mt-4 pt-4 border-t">
              <button className="flex-1 text-sm py-2 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-1"><Edit className="w-3 h-3" /> Edit</button>
              <button onClick={() => void remove(addr.id)} className="px-3 py-2 text-red-500 border border-red-200 rounded-lg hover:bg-red-50"><Trash2 className="w-3 h-3" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
