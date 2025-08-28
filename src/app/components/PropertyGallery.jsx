"use client";
import { useState, useMemo } from "react";

export default function PropertyGallery({ images }) {
  const list = useMemo(() => (Array.isArray(images) && images.length ? images.filter(Boolean) : ["/window.svg"]), [images]);
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100">
        <img src={list[active]} alt={`image-${active}`} className="w-full h-full object-cover" />
      </div>
      {list.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {list.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={`relative aspect-square overflow-hidden rounded-lg border ${i === active ? "border-blue-500" : "border-gray-200"}`}
            >
              <img src={src} alt={`thumb-${i}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


