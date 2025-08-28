import { connectDB } from "@/lib/db";
import Property from "@/models/property";

// ✅ Add Property
export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    // Support legacy single imageUrl or new imageUrls array
    const payload = {
      ...body,
      imageUrls: Array.isArray(body.imageUrls)
        ? body.imageUrls
        : body.imageUrl
        ? [body.imageUrl]
        : [],
    };

    // Remove legacy imageUrl if present to avoid schema mismatch
    delete payload.imageUrl;

    const property = await Property.create(payload);
    return Response.json({ success: true, data: property }, { status: 201 });
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}

// ✅ Get All Properties
export async function GET(req) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    const filter = userId ? { userId } : {};
    const properties = await Property.find(filter);
    return Response.json({ success: true, data: properties });
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
