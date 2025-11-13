import React, { useState, useMemo } from "react";
import productsData from "../data/products.json";
import ProductCard from "../components/ProductCard";
import Lightbox from "../components/Lightbox";

export default function Home() {
  const [lightSrc, setLightSrc] = useState(null);
  const [sortBy, setSortBy] = useState("none");
  const [filterFinish, setFilterFinish] = useState("all");

  const tiles = productsData.filter(p => p.category.toLowerCase() === "tile").slice(0, 7);
  const marbles = productsData.filter(p => p.category.toLowerCase() === "marble" || p.category.toLowerCase()==="stone").slice(0, 7);

  const applySortFilter = (list) => {
    let out = [...list];
    if (filterFinish !== "all") out = out.filter(p => p.finish.toLowerCase() === filterFinish);
    if (sortBy === "price-asc") out.sort((a,b)=>a.price-b.price);
    if (sortBy === "price-desc") out.sort((a,b)=>b.price-a.price);
    return out;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Our Products</h2>

      <div className="flex justify-center gap-4 mb-6">
        <a href="#tiles-2-2" className="px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 transition">Tiles 2/2</a>
        <a href="#tiles-2-4" className="px-4 py-2 bg-green-600 text-white rounded-md shadow-sm hover:bg-green-700 transition">Tiles 2/4</a>
      </div>

      <div className="max-w-xl mx-auto mb-6 flex gap-3 items-center justify-between">
        <div className="flex gap-2 items-center">
          <label className="text-sm">Filter Finish:</label>
          <select value={filterFinish} onChange={e=>setFilterFinish(e.target.value)} className="border rounded px-2 py-1">
            <option value="all">All</option>
            <option value="plain">Plain</option>
            <option value="textured">Textured</option>
          </select>
        </div>

        <div className="flex gap-2 items-center">
          <label className="text-sm">Sort:</label>
          <select value={sortBy} onChange={e=>setSortBy(e.target.value)} className="border rounded px-2 py-1">
            <option value="none">Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      <div id="tiles-2-2" className="mb-10">
        <h3 className="text-xl font-semibold mb-4">Tiles 2/2</h3>
        <div className="product-grid">
          {applySortFilter(tiles).map(p => (
            <ProductCard key={p.id} product={p} onImageClick={(src)=>setLightSrc(src)} />
          ))}
        </div>
      </div>

      <div id="tiles-2-4" className="mb-10">
        <h3 className="text-xl font-semibold mb-4">Tiles 2/4</h3>
        <div className="product-grid">
          {applySortFilter(marbles).map(p => (
            <ProductCard key={p.id} product={p} onImageClick={(src)=>setLightSrc(src)} />
          ))}
        </div>
      </div>

      <Lightbox src={lightSrc} alt="Preview" onClose={()=>setLightSrc(null)} />
    </section>
  );
}