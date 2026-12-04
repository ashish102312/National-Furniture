import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import { configureCloudinary } from './config/cloudinary.js';

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  await connectDB();
  configureCloudinary();

  app.listen(PORT, () => {
    console.log(`[API] National Furniture & Interiors backend listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[API] Failed to start server:', err);
  process.exit(1);
});
