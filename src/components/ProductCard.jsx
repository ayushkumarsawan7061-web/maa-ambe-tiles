import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product, onImageClick }) {
  const navigate = useNavigate();

  return (
    <div
      className="cursor-pointer bg-white dark:bg-gray-700 rounded-lg shadow-md p-4 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
    >
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-40 object-cover rounded-md mb-3"
          onClick={(e)=>{ e.stopPropagation(); onImageClick && onImageClick(product.image); }}
        />
      ) : (
        <div className="w-full h-40 bg-gray-300 dark:bg-gray-600 flex items-center justify-center rounded-md mb-3">
          <span className="text-gray-500 text-sm">Image Slot</span>
        </div>
      )}
      <h2 className="text-lg font-semibold" onClick={()=>navigate(`/product/${product.id}`)}>{product.name}</h2>
      <p className="text-sm text-gray-600 dark:text-gray-300">{product.category} • {product.color}</p>
      <p className="font-bold mt-2">₹{product.price}</p>
    </div>
  );
}