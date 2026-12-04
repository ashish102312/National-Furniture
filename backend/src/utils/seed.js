import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import Admin from '../models/Admin.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Collection from '../models/Collection.js';
import Article from '../models/Article.js';
import {
  DEFAULT_ARTICLES,
  DEFAULT_CATEGORIES,
  DEFAULT_COLLECTIONS,
  DEFAULT_PRODUCTS,
} from './seedData.js';

async function runSeed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI is required to seed MongoDB.');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB for seeding...');

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@nfiatelier.example').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMeStrong!2026';
  const adminName = process.env.ADMIN_NAME || 'NFI Atelier Admin';

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await Admin.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'superadmin',
      active: true,
    });
    console.log(`Seeded admin account: ${adminEmail}`);
  } else {
    console.log(`Admin already exists: ${adminEmail}`);
  }

  const categoryMap = new Map();
  for (const cat of DEFAULT_CATEGORIES) {
    const doc = await Category.findOneAndUpdate(
      { slug: cat.slug },
      { $setOnInsert: cat },
      { upsert: true, new: true }
    );
    categoryMap.set(cat.slug, doc._id);
  }
  console.log(`Verified ${categoryMap.size} categories.`);

  let productCount = 0;
  for (const prod of DEFAULT_PRODUCTS) {
    const { categorySlug, ...rest } = prod;
    const categoryId = categoryMap.get(categorySlug);
    await Product.findOneAndUpdate(
      { slug: rest.slug },
      { $setOnInsert: { ...rest, category: categoryId } },
      { upsert: true, new: true }
    );
    productCount += 1;
  }
  console.log(`Verified ${productCount} products.`);

  for (const col of DEFAULT_COLLECTIONS) {
    await Collection.findOneAndUpdate(
      { slug: col.slug },
      { $setOnInsert: col },
      { upsert: true, new: true }
    );
  }
  console.log(`Verified ${DEFAULT_COLLECTIONS.length} collections.`);

  for (const art of DEFAULT_ARTICLES) {
    await Article.findOneAndUpdate(
      { slug: art.slug },
      { $setOnInsert: art },
      { upsert: true, new: true }
    );
  }
  console.log(`Verified ${DEFAULT_ARTICLES.length} articles.`);

  await mongoose.disconnect();
  console.log('Seed completed cleanly.');
}

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
