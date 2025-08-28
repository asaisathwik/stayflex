import Property from "@/models/property";
import { connectDB } from "@/lib/db";
import PropertyCard from "@/app/components/PropertyCard";

export const dynamic = "force-dynamic";

export default async function PropertiesPage({ searchParams }) {
  // Require userId to view listings
  const userId = searchParams?.userId;
  if (!userId) {
    return (
      <main className="min-h-[60vh] grid place-items-center px-4">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800">Login required</h2>
          <p className="text-gray-600 mt-1">Please login to view your uploaded properties.</p>
        </div>
      </main>
    );
  }

  await connectDB();
  const properties = await Property.find({ userId }).sort({ createdAt: -1 }).lean();

  return (
    <main className="min-h-screen px-4 md:px-8 py-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800">Uploaded Properties</h1>
          <p className="text-gray-600">Explore the latest listings added by owners</p>
        </div>
      </div>

      {(!properties || properties.length === 0) ? (
        <div className="border border-dashed rounded-2xl p-10 text-center bg-white">
          <p className="text-gray-600">No properties uploaded yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((p) => (
            <PropertyCard key={p._id} property={{ ...p, _id: String(p._id) }} />
          ))}
        </div>
      )}
    </main>
  );
}


