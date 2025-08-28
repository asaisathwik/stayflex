"use client";
import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";
import HeroSection from "../components/herosection";
import BackButton from "../components/BackButton";
import PropertyCard from "../components/PropertyCard";
import EditPropform from "../components/EditPropform";

export default function OwnerPage() {
  const { user } = useUser();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!user?.id) return;
      try {
        const res = await fetch(`/api/properties?userId=${user.id}`);
        const json = await res.json();
        if (!active) return;
        if (!res.ok || !json.success) throw new Error(json.error || "Failed to load");
        setData(json.data);
      } catch (e) {
        setError(e.message);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [user?.id]);

  return (
    <main className="px-4 md:px-8 py-8">
      <div className="mb-3"><BackButton /></div>
      <HeroSection user={user} />

      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Your Properties</h2>
        {!user?.id ? (
          <p className="text-gray-600">Please login to see your uploaded properties.</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : !data ? (
          <p className="text-gray-600">Loading...</p>
        ) : data.length === 0 ? (
          <p className="text-gray-600">No properties uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((p) => (
              <div key={p._id} className="relative group">
                <PropertyCard property={p} />
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                  <button className="px-3 py-1 text-xs bg-white border rounded-lg hover:bg-gray-50" onClick={() => setEditing(p)}>Edit</button>
                  <button className="px-3 py-1 text-xs bg-red-600 text-white rounded-lg hover:bg-red-700" onClick={async () => {
                    if (!confirm('Delete this property?')) return;
                    const res = await fetch(`/api/properties/${p._id}`, { method: 'DELETE' });
                    const json = await res.json();
                    if (res.ok && json.success) setData((prev) => prev.filter((x) => x._id !== p._id));
                    else alert(json.error || 'Delete failed');
                  }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {editing && (
        <EditPropform property={editing} onClose={() => setEditing(null)} onSaved={(next) => setData((prev) => prev.map((x) => x._id === next._id ? next : x))} />
      )}
    </main>
  );
}


