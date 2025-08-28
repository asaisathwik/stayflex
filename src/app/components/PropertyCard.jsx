"use client";
import { useState, useMemo } from "react";
import Link from "next/link";

export default function PropertyCard({ property }) {
  const images = useMemo(() => {
    const arr = Array.isArray(property?.imageUrls) ? property.imageUrls.filter(Boolean) : [];
    return arr.length ? arr : ["/window.svg"]; // fallback
  }, [property]);

  const [idx, setIdx] = useState(0);
  const next = () => setIdx((p) => (p + 1) % images.length);
  const prev = () => setIdx((p) => (p - 1 + images.length) % images.length);

  const costSuffix = property?.costType === "hourly" ? "/hr" : property?.costType === "daily" ? "/day" : "/mo";

  return (
    <div className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all border border-gray-100 hover:-translate-y-0.5">
      <div className="relative h-56 bg-gray-100">
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`image-${i}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${i === idx ? "opacity-100" : "opacity-0"}`}
            loading={i === 0 ? "eager" : "lazy"}
          />
        ))}

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <h3 className="text-white text-lg font-semibold drop-shadow-sm">
              {property?.typeOfProperty || "Property"}
            </h3>
            <p className="text-white/90 text-xs">
              {property?.city}{property?.state ? `, ${property.state}` : ""}
            </p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 text-sm font-semibold text-gray-900 shadow">
            ₹{property?.cost}
            <span className="text-gray-500 ml-1">{costSuffix}</span>
          </div>
        </div>

        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 backdrop-blur-sm hover:bg-white text-gray-700 w-9 h-9 rounded-full grid place-items-center shadow"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 backdrop-blur-sm hover:bg-white text-gray-700 w-9 h-9 rounded-full grid place-items-center shadow"
              aria-label="Next image"
            >
              ›
            </button>
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full ${i === idx ? "bg-white" : "bg-white/50"}`}
                />)
              )}
            </div>
          </>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          {property?.district && (
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-100">
              {property.district}
            </span>
          )}
          {property?.locality && (
            <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
              {property.locality}
            </span>
          )}
        </div>

        {property?.description && (
          <p className="text-sm text-gray-600 line-clamp-2">{property.description}</p>
        )}

        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-2">
            {property?.flatNumber && (
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                Flat {property.flatNumber}
              </span>
            )}
            {property?.floor && (
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                Floor {property.floor}
              </span>
            )}
          </div>
          <Link href={`/properties/${property?._id}`} className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}


