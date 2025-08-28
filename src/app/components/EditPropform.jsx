"use client";
import { useEffect, useState } from "react";

export default function EditPropform({ property, onClose, onSaved }) {
  const [form, setForm] = useState(null);
  const [images, setImages] = useState([]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (property) {
      setForm({
        typeOfProperty: property.typeOfProperty || "",
        floor: property.floor || "",
        flatNumber: property.flatNumber || "",
        locality: property.locality || "",
        city: property.city || "",
        landmark: property.landmark || "",
        district: property.district || "",
        state: property.state || "",
        country: property.country || "India",
        description: property.description || "",
        cost: property.cost || "",
        costType: property.costType || "monthly",
      });
      setImages(Array.isArray(property.imageUrls) ? property.imageUrls.slice(0,3) : []);
    }
  }, [property]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const convertToBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (err) => reject(err);
  });

  const onPickImages = async (e) => {
    const files = Array.from(e.target.files || []);
    const limited = files.slice(0, 3 - images.length);
    const uploaded = [];
    for (const f of limited) {
      const base64 = await convertToBase64(f);
      const res = await fetch("/api/upload", { method: "POST", body: JSON.stringify({ file: base64 }) });
      const data = await res.json();
      if (res.ok && data?.url) uploaded.push(data.url);
    }
    setImages((prev) => [...prev, ...uploaded].slice(0,3));
  };

  const save = async (e) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch(`/api/properties/${property._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, cost: Number(form.cost), imageUrls: images }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.error || "Failed to save");
      setMsg("Saved ✅");
      onSaved && onSaved(data.data);
      onClose && onClose();
    } catch (err) {
      setMsg(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!form) return null;

  return (
    <div className="fixed inset-0 bg-blue-900/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-[95%] md:w-[860px] p-6 relative border border-gray-100 shadow-2xl max-h-[85vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl">✖</button>
        <h3 className="text-2xl font-bold mb-1">Edit Property</h3>
        <p className="text-sm text-gray-500 mb-4">Update your listing details and images.</p>
        {msg && <div className="mb-3 text-sm p-2 rounded-md bg-blue-50 text-blue-700 border border-blue-100">{msg}</div>}
        <form onSubmit={save} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">Type of Property</label>
            <input name="typeOfProperty" value={form.typeOfProperty} onChange={handleChange} className="w-full p-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">Floor</label>
            <input name="floor" value={form.floor} onChange={handleChange} className="w-full p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">Flat Number</label>
            <input name="flatNumber" value={form.flatNumber} onChange={handleChange} className="w-full p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">Locality</label>
            <input name="locality" value={form.locality} onChange={handleChange} className="w-full p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">City</label>
            <input name="city" value={form.city} onChange={handleChange} className="w-full p-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">Landmark</label>
            <input name="landmark" value={form.landmark} onChange={handleChange} className="w-full p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">District</label>
            <input name="district" value={form.district} onChange={handleChange} className="w-full p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">State</label>
            <input name="state" value={form.state} onChange={handleChange} className="w-full p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">Country</label>
            <input name="country" value={form.country} onChange={handleChange} className="w-full p-2 border rounded-lg" />
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-blue-700 mb-1">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="w-full p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">Cost</label>
            <input type="number" name="cost" value={form.cost} onChange={handleChange} className="w-full p-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1">Cost Type</label>
            <select name="costType" value={form.costType} onChange={handleChange} className="w-full p-2 border rounded-lg">
              <option value="hourly">Per Hour</option>
              <option value="daily">Per Day</option>
              <option value="monthly">Per Month</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-blue-700 mb-2">Images (max 3)</label>
            <div
              className="flex flex-col items-center justify-center w-full border-2 border-dashed rounded-xl p-6 text-center hover:border-blue-400 transition cursor-pointer"
              onClick={() => document.getElementById('edit-images-input')?.click()}
            >
              <p className="text-gray-600">Drag & drop images here, or click to select</p>
              <p className="text-xs text-gray-400">PNG, JPG up to 3 files</p>
              <input id="edit-images-input" type="file" accept="image/*" multiple onChange={onPickImages} className="hidden" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {images.map((url, idx) => (
                <div key={idx} className="relative border rounded-lg p-1">
                  <img src={url} alt={`img-${idx}`} className="w-full h-24 object-cover rounded" />
                  <button type="button" className="absolute top-1 right-1 text-xs bg-white/80 px-1 rounded" onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}>Remove</button>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 flex gap-3 mt-2 justify-end">
            <button type="submit" disabled={saving} className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">{saving ? "Saving..." : "Save Changes"}</button>
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}


