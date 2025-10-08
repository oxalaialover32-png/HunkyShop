-- TheHunkDropShop Next.js Full Project (ready to deploy)

This update fills in the full React component in `components/TheHunkDropShop.js`.

---

// components/TheHunkDropShop.js
import React, { useState } from 'react';

export default function TheHunkDropShop() {
const [products] = useState([
{
id: 'gt-001',
title: 'Adjustable Grip Trainer Pro',
price: 19.99,
img: '[https://images.unsplash.com/photo-1599058917215-4b06a8b0f6d1?auto=format&fit=crop&w=800&q=60](https://images.unsplash.com/photo-1599058917215-4b06a8b0f6d1?auto=format&fit=crop&w=800&q=60)',
description: 'Adjustable hand gripper with 10-60kg tension. Ergonomic handles.'
},
{
id: 'gt-002',
title: 'Hand Strengthener Ring Set (3pcs)',
price: 12.99,
img: '[https://images.unsplash.com/photo-1599058917210-7b8c2a9b9b2a?auto=format&fit=crop&w=800&q=60](https://images.unsplash.com/photo-1599058917210-7b8c2a9b9b2a?auto=format&fit=crop&w=800&q=60)',
description: 'Three resistance rings for progressive hand training.'
},
{
id: 'wr-001',
title: 'Wrist Roller with Rope',
price: 24.5,
img: '[https://images.unsplash.com/photo-1546484959-f7d7d6c3a8a3?auto=format&fit=crop&w=800&q=60](https://images.unsplash.com/photo-1546484959-f7d7d6c3a8a3?auto=format&fit=crop&w=800&q=60)',
description: 'Builds forearm and wrist strength using a classic wrist roller.'
},
{
id: 'rb-001',
title: 'Loop Resistance Bands (Set of 5)',
price: 15.0,
img: '[https://images.unsplash.com/photo-1599058917218-6f1a7d3e3b51?auto=format&fit=crop&w=800&q=60](https://images.unsplash.com/photo-1599058917218-6f1a7d3e3b51?auto=format&fit=crop&w=800&q=60)',
description: 'Durable latex-free bands for stretching and strength training.'
}
]);

const [cart, setCart] = useState([]);
const [checkoutLoading, setCheckoutLoading] = useState(false);
const [message, setMessage] = useState('');

function addToCart(product) {
setCart(prev => {
const existing = prev.find(p => p.id === product.id);
if (existing) {
return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
}
return [...prev, { ...product, qty: 1 }];
});
}

function removeFromCart(id) {
setCart(prev => prev.filter(p => p.id !== id));
}

function updateQty(id, qty) {
if (qty < 1) return;
setCart(prev => prev.map(p => p.id === id ? { ...p, qty } : p));
}

const subtotal = cart.reduce((s, p) => s + p.price * p.qty, 0);
const shipping = subtotal > 50 || subtotal === 0 ? 0 : 6.99;
const total = +(subtotal + shipping).toFixed(2);

async function handleCheckout() {
if (cart.length === 0) {
setMessage('Your cart is empty. Add something first!');
return;
}
setCheckoutLoading(true);
setMessage('Creating checkout...');

```
try {
  await new Promise(r => setTimeout(r, 900));
  const fakeCheckout = { id: 'cs_test_12345', url: '#' };
  setMessage('Checkout completed (simulated). Sending fulfillment request...');
  const fulfillmentPayload = {
    checkoutId: fakeCheckout.id,
    items: cart.map(c => ({ sku: c.id, qty: c.qty, title: c.title })),
    customer: { name: 'Guest', email: 'guest@example.com', address: 'Customer address placeholder' }
  };
  await new Promise(r => setTimeout(r, 900));
  const fulfillmentResp = { success: true, tracking: 'TRACK123456' };
  if (fulfillmentResp.success) {
    setMessage(`Order placed successfully! Tracking: ${fulfillmentResp.tracking}`);
    setCart([]);
  } else {
    setMessage('Order placed but fulfillment failed. Check logs.');
  }
} catch (err) {
  console.error(err);
  setMessage('Checkout failed — see console for details.');
} finally {
  setCheckoutLoading(false);
}
```

}

return ( <div className="min-h-screen bg-gray-50 text-gray-900"> <header className="bg-white shadow"> <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between"> <div className="flex items-center gap-3"> <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center text-white font-bold">H</div> <div> <h1 className="text-xl font-bold">TheHunkDropShop</h1> <p className="text-xs text-gray-500">Build your strength. Drop by for the best gear.</p> </div> </div> <nav className="flex items-center gap-4"> <button className="text-sm">Shop</button> <button className="text-sm">About</button> <button className="text-sm">Contact</button> <div className="relative"> <button className="bg-indigo-600 text-white px-3 py-1 rounded">Cart ({cart.reduce((a,b)=>a+b.qty,0)})</button> </div> </nav> </div> </header> <main className="max-w-6xl mx-auto px-6 py-10"> <section className="grid md:grid-cols-2 gap-8 items-center"> <div> <h2 className="text-4xl font-extrabold">Train Harder. Grip Stronger.</h2> <p className="mt-4 text-gray-600">Premium workout tools delivered straight to your door. No inventory, no hassle — we handle fulfillment and tracking.</p> <div className="mt-6 flex gap-3">
<button className="bg-indigo-600 text-white px-5 py-2 rounded shadow" onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}>Shop Now</button> <button className="border px-5 py-2 rounded">Learn More</button> </div> </div> <div className="rounded-lg overflow-hidden shadow-lg"> <img src="https://images.unsplash.com/photo-1517964100721-4c2b3a9d0d45?auto=format&fit=crop&w=1200&q=60" alt="hero" className="w-full h-72 object-cover" /> </div> </section> <section className="mt-12"> <h3 className="text-2xl font-bold">Featured Products</h3> <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
{products.map(p => ( <div key={p.id} className="bg-white p-4 rounded shadow-sm flex flex-col"> <img src={p.img} alt={p.title} className="w-full h-40 object-cover rounded" /> <h4 className="mt-3 font-semibold">{p.title}</h4> <p className="text-sm text-gray-500 mt-1">{p.description}</p> <div className="mt-3 flex items-center justify-between"> <div className="text-lg font-bold">${p.price.toFixed(2)}</div>
<button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => addToCart(p)}>Add</button> </div> </div>
))} </div> </section> <section className="mt-12 grid md:grid-cols-3 gap-6"> <div className="md:col-span-2 bg-white p-6 rounded shadow"> <h3 className="text-xl font-bold">Your Cart</h3>
{cart.length === 0 ? ( <p className="mt-4 text-gray-500">Cart is empty — add a grip trainer and come back.</p>
) : ( <div className="mt-4 space-y-4">
{cart.map(item => ( <div key={item.id} className="flex items-center gap-4"> <img src={item.img} className="w-20 h-20 object-cover rounded" /> <div className="flex-1"> <div className="font-semibold">{item.title}</div> <div className="text-sm text-gray-500">${item.price.toFixed(2)} each</div> </div> <div className="flex items-center gap-2">
<button className="px-2 py-1 border rounded" onClick={() => updateQty(item.id, item.qty - 1)}>-</button> <div>{item.qty}</div>
<button className="px-2 py-1 border rounded" onClick={() => updateQty(item.id, item.qty + 1)}>+</button> </div> <div className="w-24 text-right font-semibold">${(item.price * item.qty).toFixed(2)}</div>
<button className="ml-4 text-red-500" onClick={() => removeFromCart(item.id)}>Remove</button> </div>
))} </div>
)} </div> <aside className="bg-white p-6 rounded shadow"> <h4 className="font-bold">Order Summary</h4> <div className="mt-4 space-y-2"> <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div> <div className="flex justify-between text-sm text-gray-600"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div> <div className="flex justify-between font-bold text-lg mt-2"><span>Total</span><span>${total.toFixed(2)}</span></div> </div> <button className="mt-6 w-full bg-indigo-600 text-white py-2 rounded disabled:opacity-60" onClick={handleCheckout} disabled={checkoutLoading}>{checkoutLoading ? 'Processing...' : 'Checkout'}</button>
{message && <div className="mt-4 p-3 text-sm bg-gray-100 rounded">{message}</div>} </aside> </section> <section className="mt-12 bg-white p-6 rounded shadow"> <h3 className="text-xl font-bold">How Dropshipping Works (simplified)</h3> <ol className="mt-4 list-decimal list-inside text-gray-700"> <li>Customer places an order on TheHunkDropShop.</li> <li>Your backend forwards the order to the supplier (AliExpress / DSers / Zendrop).</li> <li>Supplier ships directly to the customer and returns tracking info.</li> <li>Your store updates the order status and emails the customer the tracking number.</li> </ol> </section> <footer className="mt-12 text-center text-gray-600 text-sm">
© TheHunkDropShop • Built with ❤️ for strength seekers. </footer> </main> </div>
);
}
