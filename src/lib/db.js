import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_URI_OWNER = process.env.MONGODB_URI_OWNER || MONGODB_URI;
const MONGODB_URI_RENTER = process.env.MONGODB_URI_RENTER || MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("❌ Please define the MONGODB_URI in .env.local");
}

let cached = global.mongoose;
let cachedOwner = global.mongooseOwner;
let cachedRenter = global.mongooseRenter;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

if (!cachedOwner) {
  cachedOwner = global.mongooseOwner = { conn: null, promise: null };
}

if (!cachedRenter) {
  cachedRenter = global.mongooseRenter = { conn: null, promise: null };
}

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        dbName: "dayrental",
        bufferCommands: false,
      })
      .then((mongoose) => {
        console.log("✅ MongoDB Connected");
        return mongoose;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export async function connectOwnerDB() {
  if (cachedOwner.conn) return cachedOwner.conn;

  if (!cachedOwner.promise) {
    cachedOwner.promise = mongoose
      .connect(MONGODB_URI_OWNER, {
        dbName: process.env.MONGODB_DBNAME_OWNER || "dayrental_owner",
        bufferCommands: false,
      })
      .then((mongoose) => {
        console.log("✅ MongoDB Owner Connected");
        return mongoose;
      });
  }

  cachedOwner.conn = await cachedOwner.promise;
  return cachedOwner.conn;
}

export async function connectRenterDB() {
  if (cachedRenter.conn) return cachedRenter.conn;

  if (!cachedRenter.promise) {
    cachedRenter.promise = mongoose
      .connect(MONGODB_URI_RENTER, {
        dbName: process.env.MONGODB_DBNAME_RENTER || "dayrental_renter",
        bufferCommands: false,
      })
      .then((mongoose) => {
        console.log("✅ MongoDB Renter Connected");
        return mongoose;
      });
  }

  cachedRenter.conn = await cachedRenter.promise;
  return cachedRenter.conn;
}
