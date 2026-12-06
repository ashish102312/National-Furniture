import 'dotenv/config';
import bcrypt from 'bcryptjs';
import app from './app.js';
import { connectDB, isMongoConnected } from './config/db.js';
import { configureCloudinary } from './config/cloudinary.js';
import Admin from './models/Admin.js';

const PORT = Number(process.env.PORT) || 5000;

async function ensureDefaultAdmin() {
  if (!isMongoConnected()) return;
  const count = await Admin.countDocuments();
  if (count === 0) {
    const email = (process.env.ADMIN_EMAIL || 'admin@nfiatelier.example').toLowerCase();
    const password = process.env.ADMIN_PASSWORD || 'ChangeMeStrong!2026';
    const name = process.env.ADMIN_NAME || 'NFI Atelier Admin';
    const passwordHash = await bcrypt.hash(password, 12);
    await Admin.create({ name, email, passwordHash, role: 'superadmin', active: true });
    console.log(`[Seed] Created initial admin account: ${email}`);
  }
}

async function startServer() {
  await connectDB();
  await ensureDefaultAdmin();
  configureCloudinary();

  app.listen(PORT, () => {
    console.log(`[API] National Furniture & Interiors backend listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[API] Failed to start server:', err);
  process.exit(1);
});
