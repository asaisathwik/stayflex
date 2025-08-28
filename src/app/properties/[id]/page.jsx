import { connectDB } from "@/lib/db";
import Property from "@/models/property";
import PropertyGallery from "@/app/components/PropertyGallery";
import BackButton from "@/app/components/BackButton";
import { connectOwnerDB } from "@/lib/db";
import OwnerUser from "@/models/OwnerUser";

export default async function PropertyDetails({ params }) {
  const { id } = params;
  await connectDB();
  const p = await Property.findById(id).lean();

  if (!p) {
    return (
      <main className="min-h-[60vh] grid place-items-center">
        <p className="text-gray-600">Property not found.</p>
      </main>
    );
  }

  const images = Array.isArray(p.imageUrls) && p.imageUrls.length ? p.imageUrls : ["/window.svg"]; 
  // Fetch owner contact (if available)
  let owner = null;
  try {
    if (p.userId) {
      await connectOwnerDB();
      owner = await OwnerUser.findById(p.userId).lean();
    }
  } catch {}
  const costSuffix = p.costType === "hourly" ? "/hr" : p.costType === "daily" ? "/day" : "/mo";

  return (
    <main className="min-h-screen px-4 md:px-8 py-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="mb-4">
        <BackButton />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <PropertyGallery images={images} />
          {p.description && (
            <p className="mt-4 text-gray-700 whitespace-pre-line">{p.description}</p>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow p-6 border border-gray-100">
          <h1 className="text-2xl font-extrabold text-gray-900 mb-1">{p.typeOfProperty}</h1>
          <p className="text-gray-600">{p.city}{p.state ? `, ${p.state}` : ""}</p>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-gray-900">₹{p.cost}</span>
            <span className="text-gray-500">{costSuffix}</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {p.flatNumber && <div className="bg-gray-50 rounded-lg p-3">Flat: {p.flatNumber}</div>}
            {p.floor && <div className="bg-gray-50 rounded-lg p-3">Floor: {p.floor}</div>}
            {p.locality && <div className="bg-gray-50 rounded-lg p-3">Locality: {p.locality}</div>}
            {p.landmark && <div className="bg-gray-50 rounded-lg p-3">Landmark: {p.landmark}</div>}
            {p.district && <div className="bg-gray-50 rounded-lg p-3">District: {p.district}</div>}
            {p.country && <div className="bg-gray-50 rounded-lg p-3">Country: {p.country}</div>}
          </div>

          {owner && (
            <div className="mt-6 border-t pt-4">
              <h3 className="font-semibold text-gray-800 mb-2">Owner Contact</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {owner.phone && <div className="bg-blue-50 text-blue-800 rounded-lg p-3">Phone: {owner.phone}</div>}
                {owner.email && <div className="bg-blue-50 text-blue-800 rounded-lg p-3">Email: {owner.email}</div>}
              </div>
              <div className="mt-4 flex gap-2">
                {owner.email && <a href={`mailto:${owner.email}`} className="px-4 py-2 rounded-lg border bg-white text-blue-700 hover:bg-blue-50">Email</a>}
                {owner.phone && <a href={`tel:${owner.phone}`} className="px-4 py-2 rounded-lg border bg-white text-blue-700 hover:bg-blue-50">Call</a>}
                {owner.phone && <a href={`https://wa.me/${owner.phone}`} target="_blank" className="px-4 py-2 rounded-lg border bg-green-600 text-white hover:bg-green-700">WhatsApp</a>}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}


