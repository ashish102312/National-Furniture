import mongoose from 'mongoose';

let mongoConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  const allowFallback = process.env.ALLOW_LOCAL_FALLBACK !== 'false' && process.env.NODE_ENV !== 'production';

  if (!uri) {
    if (allowFallback) {
      console.warn('[DB] MONGODB_URI not set. Running in development local-JSON persistence mode.');
      mongoConnected = false;
      return false;
    }
    throw new Error('MONGODB_URI environment variable is required in production.');
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    mongoConnected = true;
    console.log(`[DB] Connected to MongoDB: ${mongoose.connection.host}`);
    return true;
  } catch (err) {
    if (allowFallback) {
      console.warn(
        `[DB] MongoDB unavailable (${err.message}). Falling back to development local-JSON store.`
      );
      mongoConnected = false;
      return false;
    }
    throw err;
  }
}

export function isMongoConnected() {
  return mongoConnected && mongoose.connection.readyState === 1;
}
