import { connectDB } from "@/lib/db";
import Property from "@/models/property";

export async function GET(_req, { params }) {
  try {
    await connectDB();
    const item = await Property.findById(params.id);
    if (!item) return Response.json({ success: false, error: "Not found" }, { status: 404 });
    return Response.json({ success: true, data: item });
  } catch (e) {
    return Response.json({ success: false, error: e.message }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    await connectDB();
    const body = await req.json();
    const update = { ...body };
    if (update.imageUrl && !update.imageUrls) {
      update.imageUrls = [update.imageUrl];
      delete update.imageUrl;
    }
    const item = await Property.findByIdAndUpdate(params.id, update, { new: true });
    if (!item) return Response.json({ success: false, error: "Not found" }, { status: 404 });
    return Response.json({ success: true, data: item });
  } catch (e) {
    return Response.json({ success: false, error: e.message }, { status: 500 });
  }
}

export async function DELETE(_req, { params }) {
  try {
    await connectDB();
    const result = await Property.findByIdAndDelete(params.id);
    if (!result) return Response.json({ success: false, error: "Not found" }, { status: 404 });
    return Response.json({ success: true });
  } catch (e) {
    return Response.json({ success: false, error: e.message }, { status: 500 });
  }
}


