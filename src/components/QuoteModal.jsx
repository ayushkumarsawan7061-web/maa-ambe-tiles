import React, { useState } from "react";

export default function QuoteModal({ open, product, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");

  if (!open) return null;

  const handleSend = () => {
    const subject = encodeURIComponent(`Quote Request: ${product.name} (${product.code})`);
    const body = encodeURIComponent(
      `Product: ${product.name} (%0A` +
      `Code: ${product.code} %0A` +
      `Quantity: ${qty} %0A` +
      `Name: ${name} %0A` +
      `Email: ${email} %0A%0A` +
      `Message: ${msg})`
    );
    window.location.href = `mailto:info@maaambe.com?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-md p-4">
        <h3 className="text-lg font-semibold mb-2">Request Quote</h3>
        <p className="text-sm text-gray-600 mb-3">Product: {product.name} ({product.code})</p>

        <label className="block text-sm">Your Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="w-full border rounded px-2 py-1 mb-2" />

        <label className="block text-sm">Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full border rounded px-2 py-1 mb-2" />

        <label className="block text-sm">Quantity</label>
        <input type="number" value={qty} onChange={e=>setQty(e.target.value)} className="w-full border rounded px-2 py-1 mb-2" />

        <label className="block text-sm">Message (optional)</label>
        <textarea value={msg} onChange={e=>setMsg(e.target.value)} className="w-full border rounded px-2 py-1 mb-3" rows="3" />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 border rounded">Cancel</button>
          <button onClick={handleSend} className="px-3 py-1 bg-green-600 text-white rounded">Send Email</button>
        </div>
      </div>
    </div>
  );
}