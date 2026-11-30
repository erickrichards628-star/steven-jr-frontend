'use client';

import { orders } from '@/lib/data';
import { FileText, Download } from 'lucide-react';

export default function InvoicesPage() {
  return (
    <div className="p-6 lg:p-8">
      <h1 className="font-serif text-3xl font-bold mb-6">Invoices</h1>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-gray-500">Invoice #</th>
              <th className="text-left p-4 text-sm font-medium text-gray-500 hidden md:table-cell">Order</th>
              <th className="text-left p-4 text-sm font-medium text-gray-500">Date</th>
              <th className="text-left p-4 text-sm font-medium text-gray-500">Amount</th>
              <th className="text-right p-4 text-sm font-medium text-gray-500">Download</th>
            </tr>
          </thead>
          <tbody>
            {orders.slice(0, 15).map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#C89B3C]" />
                    <span className="font-medium text-sm">INV-{order.orderNumber}</span>
                  </div>
                </td>
                <td className="p-4 text-sm hidden md:table-cell">{order.orderNumber}</td>
                <td className="p-4 text-sm text-gray-600">{new Date(order.date).toLocaleDateString()}</td>
                <td className="p-4 font-semibold text-sm">KSh {order.total.toLocaleString()}</td>
                <td className="p-4 text-right">
                  <button className="p-2 hover:bg-gray-100 rounded-lg"><Download className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
