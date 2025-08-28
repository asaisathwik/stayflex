"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddPropertyModal({ onClose, user }) {
  const router = useRouter();
  const [form, setForm] = useState({
    typeOfProperty: "",
    floor: "",
    flatNumber: "",
    locality: "",
    city: "",
    landmark: "",
    district: "",
    state: "",
    country: "India",
    description: "",
    cost: "",
    costType: "monthly",
    images: [],
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "images") {
      const selected = Array.from(files || []);
      const combined = [...form.images, ...selected].slice(0, 3);
      setForm({ ...form, images: combined });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const convertToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (err) => reject(err);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?.id) {
      setMessageType("error");
      setMessage("Please login to add a property.");
      return;
    }

    try {
      setSubmitting(true);

      let imageUrls = [];
      if (form.images && form.images.length) {
        const uploads = form.images.map(async (file) => {
          const base64 = await convertToBase64(file);
          const uploadRes = await fetch("/api/upload", {
            method: "POST",
            body: JSON.stringify({ file: base64 }),
          });
          const uploadData = await uploadRes.json();
          if (!uploadRes.ok || !uploadData?.url) {
            throw new Error(uploadData?.error || "Image upload failed");
          }
          return uploadData.url;
        });
        imageUrls = await Promise.all(uploads);
      }

      const mappedCostType = ["hourly", "daily", "monthly"].includes(form.costType)
        ? form.costType
        : form.costType === "hour"
        ? "hourly"
        : form.costType === "day"
        ? "daily"
        : "monthly";

      const payload = {
        typeOfProperty: form.typeOfProperty,
        floor: form.floor,
        flatNumber: form.flatNumber,
        locality: form.locality,
        city: form.city,
        landmark: form.landmark,
        district: form.district,
        state: form.state,
        country: form.country || "India",
        description: form.description,
        cost: form.cost ? Number(form.cost) : undefined,
        costType: mappedCostType,
        imageUrls,
        userId: user.id,
      };

      const res = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || "Failed to add property");
      }

      setMessageType("success");
      setMessage("Property added successfully!");
      // Navigate to home after short delay
      setTimeout(() => {
        if (onClose) onClose();
        router.push(`/properties?userId=${user.id}`);
      }, 600);
      setForm({
        typeOfProperty: "",
        floor: "",
        flatNumber: "",
        locality: "",
        city: "",
        landmark: "",
        district: "",
        state: "",
        country: "India",
        description: "",
        cost: "",
        costType: "monthly",
        images: [],
      });
    } catch (err) {
      setMessageType("error");
      setMessage(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-2xl font-bold mb-4">Add Property Details</h2>

      {message && (
        <div className={`w-full mb-3 p-3 rounded-lg text-sm ${
          messageType === "success" ? "bg-green-50 text-green-700 border border-green-200" :
          messageType === "error" ? "bg-red-50 text-red-700 border border-red-200" :
          "bg-blue-50 text-blue-700 border border-blue-200"
        }`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5 max-h-[70vh] overflow-y-auto pr-2 w-full">
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">Type of Property</label>
          <input
            type="text"
            name="typeOfProperty"
            placeholder="e.g., Apartment, House"
            value={form.typeOfProperty}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">Floor</label>
          <input
            type="text"
            name="floor"
            placeholder="Floor"
            value={form.floor}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">Flat Number</label>
          <input
            type="text"
            name="flatNumber"
            placeholder="Flat Number"
            value={form.flatNumber}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">Locality</label>
          <input
            type="text"
            name="locality"
            placeholder="Locality"
            value={form.locality}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">City</label>
          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">Landmark</label>
          <input
            type="text"
            name="landmark"
            placeholder="Landmark"
            value={form.landmark}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">District</label>
          <input
            type="text"
            name="district"
            placeholder="District"
            value={form.district}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">State</label>
          <input
            type="text"
            name="state"
            placeholder="State"
            value={form.state}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">Country</label>
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={form.country}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="md:col-span-2">
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">Description</label>
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
        </div>
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">Cost</label>
          <input
            type="number"
            name="cost"
            placeholder="Cost"
            value={form.cost}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">Cost Type</label>
          <select
            name="costType"
            value={form.costType}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="hourly">Per Hour</option>
            <option value="daily">Per Day</option>
            <option value="monthly">Per Month</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2">Upload Images (max 3)</label>
          <div
            className="flex flex-col items-center justify-center w-full border-2 border-dashed rounded-xl p-6 text-center hover:border-blue-400 transition cursor-pointer"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const dropped = Array.from(e.dataTransfer.files || []);
              const combined = [...form.images, ...dropped].slice(0, 3);
              setForm({ ...form, images: combined });
            }}
            onClick={() => document.getElementById("file-input-images")?.click()}
          >
            <p className="text-gray-600">Drag & drop images here, or click to select</p>
            <p className="text-xs text-gray-400">PNG, JPG up to 3 files</p>
            <input
              id="file-input-images"
              type="file"
              name="images"
              accept="image/*"
              multiple
              onChange={handleChange}
              className="hidden"
            />
          </div>
          {!!form.images.length && (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {form.images.map((file, idx) => (
                <div key={idx} className="relative border rounded-lg p-2 flex flex-col items-center">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`preview-${idx}`}
                    className="w-full h-24 object-cover rounded"
                  />
                  <button
                    type="button"
                    className="mt-2 text-xs text-red-600 hover:underline"
                    onClick={() => {
                      const copy = [...form.images];
                      copy.splice(idx, 1);
                      setForm({ ...form, images: copy });
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
          {form.images.length >= 3 && (
            <p className="mt-2 text-xs text-gray-500">Maximum of 3 images selected.</p>
          )}
        </div>

        <div className="md:col-span-2 flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            {submitting ? "Submitting..." : "Submit Property"}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
