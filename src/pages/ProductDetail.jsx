import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import productsData from "../data/products.json";
import QuoteModal from "../components/QuoteModal";

export default function ProductDetail() {
  const { id } = useParams();
  const product = productsData.find(p => p.id === parseInt(id));
  const [openQuote, setOpenQuote] = useState(false);

  if (!product) return <p className="text-center mt-10">Product not found</p>;

  const specs = [
    { label: "Tile Name", value: product.name },
    { label: "Brand", value: product.brand },
    { label: "Tile Number", value: product.code },
    { label: "Size", value: product.size },
    { label: "Thickness", value: product.thickness },
    { label: "Finish", value: product.finish },
    { label: "Color", value: product.color },
    { label: "Price (per unit)", value: `₹${product.price}` },
  ];

  const handleDownloadSpec = () => {
    // create a printable window with the spec table
    const w = window.open("", "_blank", "width=800,height=900");
    const html = `
      <html>
      <head>
        <title>Spec - ${product.name}</title>
        <style>body{font-family: Arial, sans-serif;padding:20px} table{width:100%;border-collapse:collapse} td{padding:8px;border:1px solid #ddd}</style>
      </head>
      <body>
        <h2>${product.name}</h2>
        <img src="${product.image || ''}" style="max-width:100%;height:auto" />
        <h3>Specifications</h3>
        <table>
          ${specs.map(s=>`<tr><td style="font-weight:600;width:40%">${s.label}</td><td>${s.value}</td></tr>`).join("")}
        </table>
      </body>
      </html>
    `;
    w.document.write(html);
    w.document.close();
    w.focus();
    setTimeout(()=>w.print(), 600);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Link to="/" className="text-blue-600 underline">← Back to products</Link>

      <div className="mt-6 bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-96 object-cover rounded-md shadow-sm" />
          ) : (
            <div className="w-full h-96 bg-gray-200 dark:bg-gray-600 rounded-md flex items-center justify-center">
              <span className="text-gray-500">No image</span>
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
          <p className="text-sm text-gray-600 mb-4">{product.category} • {product.color}</p>

          <div className="mb-4">
            <h3 className="font-semibold mb-2">Product Specifications</h3>
            <table className="w-full text-sm">
              <tbody>
                {specs.map(s => (
                  <tr key={s.label} className="border-b">
                    <td className="py-2 font-medium w-1/2 text-gray-700 dark:text-gray-200">{s.label}</td>
                    <td className="py-2 text-gray-600 dark:text-gray-300">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex gap-3">
            <button onClick={()=>setOpenQuote(true)} className="px-4 py-2 bg-green-600 text-white rounded-md shadow-sm">Request Quote</button>
            <button onClick={handleDownloadSpec} className="px-4 py-2 border rounded-md text-sm">Download Spec / Print</button>
            <a href={`mailto:info@maaambe.com?subject=Inquiry for ${product.name} (${product.code})`} className="px-4 py-2 border rounded-md text-sm">Contact Sales</a>
          </div>
        </div>
      </div>

      <QuoteModal open={openQuote} product={product} onClose={()=>setOpenQuote(false)} />
    </div>
  );
}