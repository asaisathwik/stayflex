import Property from "@/models/property";
import { connectDB } from "@/lib/db";
import PropertyCard from "@/app/components/PropertyCard";
import BackButton from "@/app/components/BackButton";

export const dynamic = "force-dynamic";

export default async function RenterPage() {
  await connectDB();
  // For renters: browse all available properties (later we can add filters and availability)
  const properties = await Property.find({}).sort({ createdAt: -1 }).lean();

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="px-4 md:px-8 pt-4"><BackButton /></div>
      <section className="px-4 pt-16 pb-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800">Find Your Next Stay</h1>
            <p className="text-gray-600">Browse properties and contact owners directly.</p>
          </div>
          <div className="flex gap-2">
            <a href="mailto:owner@example.com" className="px-4 py-2 rounded-lg border bg-white text-blue-700 hover:bg-blue-50">Email</a>
            <a href="tel:+910000000000" className="px-4 py-2 rounded-lg border bg-white text-blue-700 hover:bg-blue-50">Call</a>
            <a href="https://wa.me/910000000000" target="_blank" className="px-4 py-2 rounded-lg border bg-green-600 text-white hover:bg-green-700">WhatsApp</a>
          </div>
        </div>
      </section>

      {(!properties || properties.length === 0) ? (
        <div className="border border-dashed rounded-2xl p-10 text-center bg-white">
          <p className="text-gray-600">No properties available yet.</p>
        </div>
      ) : (
        <div className="px-4 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
          {properties.map((p) => (
            <PropertyCard key={p._id} property={{ ...p, _id: String(p._id) }} />
          ))}
        </div>
      )}
      <footer className="px-4 py-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} StayFlex</footer>
    </main>
  );
}


