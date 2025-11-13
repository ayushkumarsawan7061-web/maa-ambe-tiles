import React from "react";

export default function Lightbox({ src, alt, onClose }) {
  if (!src) return null;
  return (
    <div onClick={onClose} className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div onClick={(e)=>e.stopPropagation()} className="max-w-4xl w-full">
        <img src={src} alt={alt} className="w-full h-auto rounded-md shadow-lg" />
        <div className="text-right mt-2">
          <button onClick={onClose} className="px-3 py-1 bg-white rounded">Close</button>
        </div>
      </div>
    </div>
  );
}