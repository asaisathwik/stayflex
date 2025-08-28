import { connectRenterDB } from "@/lib/db";
import RenterUser from "@/models/RenterUser";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    await connectRenterDB();
    const { type, name, phone, email, password, confirm } = await req.json();

    if (type === "signup") {
      if (!name || !phone || !email || !password || !confirm) {
        return Response.json({ success: false, message: "All fields are required" }, { status: 400 });
      }
      if (password !== confirm) {
        return Response.json({ success: false, message: "Passwords do not match" }, { status: 400 });
      }

      const existing = await RenterUser.findOne({ $or: [{ email }, { phone }] });
      if (existing) {
        return Response.json({ success: false, message: "User already exists" }, { status: 400 });
      }

      const hashed = await bcrypt.hash(password, 10);
      const user = await RenterUser.create({ name, phone, email, password: hashed });

      return Response.json({
        success: true,
        message: "Signup successful",
        user: { id: user._id, name: user.name, phone: user.phone, email: user.email },
      });
    }

    if (type === "login") {
      if ((!email && !phone) || !password) {
        return Response.json({ success: false, message: "Email/Phone and password required" }, { status: 400 });
      }

      const user = await RenterUser.findOne({ $or: [{ email }, { phone }] });
      if (!user) {
        return Response.json({ success: false, message: "User not found" }, { status: 404 });
      }

      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return Response.json({ success: false, message: "Invalid credentials" }, { status: 400 });
      }

      return Response.json({
        success: true,
        message: "Login successful",
        user: { id: user._id, name: user.name, phone: user.phone, email: user.email },
      });
    }

    return Response.json({ success: false, message: "Invalid request" }, { status: 400 });
  } catch (err) {
    return Response.json({ success: false, message: err.message }, { status: 500 });
  }
}


