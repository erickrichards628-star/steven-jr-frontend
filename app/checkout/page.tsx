'use client';

import { useStore } from '@/components/providers';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, Smartphone, Wallet, Banknote, Check, Lock, Truck, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiGet, apiPost } from '@/lib/api';

interface CheckoutOrderResponse { orderNumber: string; payment?: { status: string; checkoutRequestId?: string; customerMessage?: string } }
interface PaymentStatusResponse { paymentStatus: string; orderStatus: string }

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useStore();
  const { toast } = useToast();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState('mpesa');
  const [success, setSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [mpesaPhone, setMpesaPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', address: '', city: '', country: 'Kenya', zip: '',
    cardNumber: '', cardName: '', expiry: '', cvv: '',
  });

  const shipping = cartTotal > 1000 ? 0 : 50;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  const waitForMpesa = async (order: CheckoutOrderResponse) => {
    if (!order.payment?.checkoutRequestId) throw new Error('M-Pesa request was not created. Please try again.');
    const deadline = Date.now() + 120000;
    while (Date.now() < deadline) {
      await new Promise((resolve) => window.setTimeout(resolve, 3000));
      const status = await apiGet<PaymentStatusResponse>(`/orders/${encodeURIComponent(order.orderNumber)}/payment-status?checkoutRequestId=${encodeURIComponent(order.payment.checkoutRequestId)}`);
      if (status.paymentStatus === 'PAID') return;
      if (status.paymentStatus === 'FAILED' || status.orderStatus === 'CANCELLED') throw new Error('The M-Pesa payment was not completed. You can try again.');
    }
    throw new Error('Payment is still pending. Check your phone and use order tracking to confirm the result.');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      if (payment === 'mpesa' && !mpesaPhone.trim()) throw new Error('Enter the M-Pesa number that should receive the prompt.');
      const order = await apiPost<CheckoutOrderResponse>('/orders/guest', {
        items: cart.map((item) => ({ productId: item.productId, quantity: item.quantity })),
        shipping: {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          country: form.country,
          zip: form.zip,
        },
        paymentMethod: payment === 'mpesa' ? 'MPESA' : payment === 'visa' ? 'CARD' : payment === 'paypal' ? 'PAYPAL' : 'COD',
        mpesaPhone: payment === 'mpesa' ? mpesaPhone : undefined,
      });
      if (payment === 'mpesa') {
        toast({ title: 'M-Pesa prompt sent', description: order.payment?.customerMessage ?? 'Check your phone and enter your M-Pesa PIN.' });
        await waitForMpesa(order);
      }
      setOrderNumber(order.orderNumber);
      setSuccess(true);
      clearCart();
      setTimeout(() => router.push('/'), 5000);
    } catch (error) {
      toast({ title: payment === 'mpesa' ? 'M-Pesa payment not completed' : 'Unable to place order', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
    } finally { setSubmitting(false); }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-12 rounded-3xl border border-gray-100 text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="font-serif text-3xl font-bold mb-3">Order Confirmed!</h1>
          <p className="text-gray-500 mb-6">Thank you for your purchase. Your order has been placed successfully.</p>
          <div className="bg-gray-50 p-4 rounded-xl mb-6">
            <p className="text-sm text-gray-500">Order Number</p>
            <p className="font-mono font-bold text-lg">{orderNumber}</p>
          </div>
          <p className="text-sm text-gray-500 mb-6">A confirmation email has been sent. You will be redirected to the home page shortly.</p>
          <button onClick={() => router.push('/')} className="btn-luxury w-full"><span>Back to Home</span></button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl mb-4">Your cart is empty</h1>
          <button onClick={() => router.push('/shop')} className="btn-luxury"><span>Shop Now</span></button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="font-serif text-4xl font-bold mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {['Shipping', 'Payment', 'Review'].map((s, i) => (
            <div key={s} className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-[#C89B3C] text-white' : 'bg-gray-200 text-gray-500'}`}>
                {step > i + 1 ? <Check className="w-5 h-5" /> : i + 1}
              </div>
              <span className={`text-sm font-medium ${step >= i + 1 ? 'text-[#111111]' : 'text-gray-400'}`}>{s}</span>
              {i < 2 && <div className="w-12 h-0.5 bg-gray-200" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-gray-100 space-y-6">
              {step === 1 && (
                <>
                  <h2 className="font-serif text-xl font-semibold">Shipping Information</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input required placeholder="First Name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                    <input required placeholder="Last Name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                    <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                    <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                    <input required placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="md:col-span-2 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                    <input required placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                    <select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]">
                      <option>Kenya</option><option>Uganda</option><option>Tanzania</option><option>Rwanda</option>
                    </select>
                    <input placeholder="ZIP Code" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                  </div>
                  <button type="button" onClick={() => setStep(2)} className="btn-luxury w-full"><span>Continue to Payment</span></button>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="font-serif text-xl font-semibold">Payment Method</h2>
                  <div className="space-y-3">
                    {[
                      { id: 'mpesa', icon: Smartphone, label: 'M-Pesa STK Push', desc: 'Receive a prompt on your phone' },
                      { id: 'visa', icon: CreditCard, label: 'Visa / MasterCard', desc: 'Pay with your card' },
                      { id: 'paypal', icon: Wallet, label: 'PayPal', desc: 'Pay with your PayPal account' },
                      { id: 'cod', icon: Banknote, label: 'Cash on Delivery', desc: 'Pay when you receive' },
                    ].map((m) => (
                      <label key={m.id} className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-colors ${payment === m.id ? 'border-[#C89B3C] bg-[#C89B3C]/5' : 'border-gray-200'}`}>
                        <input type="radio" name="payment" checked={payment === m.id} onChange={() => setPayment(m.id)} className="hidden" />
                        <m.icon className="w-6 h-6 text-[#C89B3C]" />
                        <div><p className="font-medium">{m.label}</p><p className="text-sm text-gray-500">{m.desc}</p></div>
                      </label>
                    ))}
                  </div>

                  {payment === 'mpesa' && (
                    <div className="p-4 bg-green-50 rounded-xl">
                      <p className="text-sm text-green-700 mb-2">Enter your M-Pesa phone number to receive a payment prompt:</p>
                      <input required placeholder="0712 345 678" value={mpesaPhone} onChange={(e) => setMpesaPhone(e.target.value)} className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:border-green-500" />
                      <p className="mt-2 text-xs text-green-700">The checkout total shown in your order summary will be sent as the M-Pesa prompt amount. Keep this page open until payment is confirmed.</p>
                    </div>
                  )}

                  {payment === 'visa' && (
                    <div className="space-y-3">
                      <input placeholder="Card Number" value={form.cardNumber} onChange={(e) => setForm({ ...form, cardNumber: e.target.value })} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                      <input placeholder="Name on Card" value={form.cardName} onChange={(e) => setForm({ ...form, cardName: e.target.value })} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                      <div className="grid grid-cols-2 gap-3">
                        <input placeholder="MM/YY" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                        <input placeholder="CVV" value={form.cvv} onChange={(e) => setForm({ ...form, cvv: e.target.value })} className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="flex-1 py-4 border border-gray-200 rounded-lg font-medium uppercase tracking-wider text-xs hover:bg-gray-50">Back</button>
                    <button type="button" onClick={() => setStep(3)} className="flex-1 btn-luxury"><span>Review Order</span></button>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="font-serif text-xl font-semibold">Review Your Order</h2>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1"><p className="text-sm font-medium">{item.name}</p><p className="text-xs text-gray-500">Qty: {item.quantity}</p></div>
                        <p className="font-semibold text-sm">KSh {(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl text-sm space-y-1">
                    <p><strong>Ship to:</strong> {form.firstName} {form.lastName}, {form.address}, {form.city}, {form.country}</p>
                    <p><strong>Payment:</strong> {payment === 'mpesa' ? 'M-Pesa' : payment === 'visa' ? 'Visa/MasterCard' : payment === 'paypal' ? 'PayPal' : 'Cash on Delivery'}</p>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(2)} className="flex-1 py-4 border border-gray-200 rounded-lg font-medium uppercase tracking-wider text-xs hover:bg-gray-50">Back</button>
                    <button type="submit" disabled={submitting} className="flex-1 btn-luxury disabled:opacity-60"><span className="flex items-center justify-center gap-2">{submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> {payment === 'mpesa' ? 'Waiting for payment...' : 'Placing order...'}</> : <><Lock className="h-4 w-4" /> {payment === 'mpesa' ? 'Pay with M-Pesa' : 'Place Order'}</>}</span></button>
                  </div>
                </>
              )}
            </form>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-gray-100">
              <h2 className="font-serif text-xl font-semibold mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span>KSh {cartTotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span>{shipping === 0 ? 'Free' : `KSh ${shipping}`}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Tax (8%)</span><span>KSh {tax.toFixed(2)}</span></div>
                <div className="flex justify-between font-semibold text-base pt-2 border-t"><span>Total</span><span className="text-[#C89B3C]">KSh {total.toFixed(2)}</span></div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-3">
              <Truck className="w-6 h-6 text-[#C89B3C]" />
              <p className="text-sm text-gray-600">Estimated delivery: 2-3 weeks</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-3">
              <Lock className="w-6 h-6 text-[#C89B3C]" />
              <p className="text-sm text-gray-600">Secure 256-bit SSL encryption</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
