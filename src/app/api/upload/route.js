import cloudinary from "@/lib/cloudinary";

export async function POST(req) {
  try {
    const { file } = await req.json(); // base64 or remote URL

    async function attemptUpload(attempt = 1) {
      try {
        const res = await cloudinary.uploader.upload(file, { folder: "rentify/properties" });
        return res;
      } catch (e) {
        if (
          attempt < 2 &&
          typeof e?.message === "string" &&
          e.message.toLowerCase().includes("stale request")
        ) {
          // retry once for stale-request errors
          return attemptUpload(attempt + 1);
        }
        throw e;
      }
    }

    const uploadRes = await attemptUpload();
    return Response.json({ success: true, url: uploadRes.secure_url });
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
