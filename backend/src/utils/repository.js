import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';
import { isMongoConnected } from '../config/db.js';
import Admin from '../models/Admin.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Collection from '../models/Collection.js';
import Article from '../models/Article.js';
import Enquiry from '../models/Enquiry.js';
import NewsletterSubscriber from '../models/NewsletterSubscriber.js';
import {
  DEFAULT_ARTICLES,
  DEFAULT_CATEGORIES,
  DEFAULT_COLLECTIONS,
  DEFAULT_PRODUCTS,
} from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_DB_PATH = path.resolve(__dirname, '../data/localDb.json');

function genId() {
  return crypto.randomBytes(12).toString('hex');
}

function nowIso() {
  return new Date().toISOString();
}

function createInitialLocalDb() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@nfiatelier.example').toLowerCase();
  const adminPass = process.env.ADMIN_PASSWORD || 'ChangeMeStrong!2026';
  const adminName = process.env.ADMIN_NAME || 'NFI Atelier Admin';
  const passwordHash = bcrypt.hashSync(adminPass, 10);

  const categories = DEFAULT_CATEGORIES.map((c) => ({
    _id: genId(),
    ...c,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }));

  const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

  const products = DEFAULT_PRODUCTS.map((p) => {
    const { categorySlug, ...rest } = p;
    const cat = categoryBySlug.get(categorySlug) || categories[0];
    return {
      _id: genId(),
      ...rest,
      category: cat._id,
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };
  });

  const collections = DEFAULT_COLLECTIONS.map((c) => ({
    _id: genId(),
    ...c,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }));

  const articles = DEFAULT_ARTICLES.map((a) => ({
    _id: genId(),
    ...a,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }));

  const admins = [
    {
      _id: genId(),
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'superadmin',
      active: true,
      createdAt: nowIso(),
      updatedAt: nowIso(),
    },
  ];

  return {
    admins,
    categories,
    products,
    collections,
    articles,
    enquiries: [],
    subscribers: [],
  };
}

function readLocalDb() {
  if (!fs.existsSync(LOCAL_DB_PATH)) {
    fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
    const initial = createInitialLocalDb();
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  const raw = fs.readFileSync(LOCAL_DB_PATH, 'utf8');
  return JSON.parse(raw);
}

function writeLocalDb(db) {
  fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(db, null, 2), 'utf8');
}

function attachCategory(product, categories) {
  const cat = categories.find((c) => String(c._id) === String(product.category));
  return {
    ...product,
    category: cat
      ? { _id: cat._id, name: cat.name, slug: cat.slug, itemCountLabel: cat.itemCountLabel }
      : null,
  };
}

// --- Admin ---
export async function findAdminByEmail(email) {
  const normalized = String(email).toLowerCase().trim();
  if (isMongoConnected()) {
    return Admin.findOne({ email: normalized }).select('+passwordHash').lean();
  }
  const db = readLocalDb();
  return db.admins.find((a) => a.email === normalized) || null;
}

export async function findAdminById(id) {
  if (isMongoConnected()) {
    return Admin.findById(id).lean();
  }
  const db = readLocalDb();
  const admin = db.admins.find((a) => String(a._id) === String(id));
  if (!admin) return null;
  const { passwordHash: _omit, ...safe } = admin;
  return safe;
}

export async function touchAdminLogin(id) {
  if (isMongoConnected()) {
    await Admin.findByIdAndUpdate(id, { lastLoginAt: new Date() });
    return;
  }
  const db = readLocalDb();
  const idx = db.admins.findIndex((a) => String(a._id) === String(id));
  if (idx !== -1) {
    db.admins[idx].lastLoginAt = nowIso();
    writeLocalDb(db);
  }
}

// --- Categories ---
export async function listCategories({ includeInactive = false } = {}) {
  if (isMongoConnected()) {
    const filter = includeInactive ? {} : { active: true };
    return Category.find(filter).sort({ sortOrder: 1, name: 1 }).lean();
  }
  const db = readLocalDb();
  return db.categories
    .filter((c) => (includeInactive ? true : c.active))
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name));
}

export async function createCategory(payload) {
  if (isMongoConnected()) {
    return Category.create(payload);
  }
  const db = readLocalDb();
  if (db.categories.some((c) => c.slug === payload.slug)) {
    const err = new Error('Category slug already exists.');
    err.statusCode = 409;
    throw err;
  }
  const created = { _id: genId(), ...payload, createdAt: nowIso(), updatedAt: nowIso() };
  db.categories.push(created);
  writeLocalDb(db);
  return created;
}

export async function updateCategory(id, payload) {
  if (isMongoConnected()) {
    return Category.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
  }
  const db = readLocalDb();
  const idx = db.categories.findIndex((c) => String(c._id) === String(id));
  if (idx === -1) return null;
  if (payload.slug && db.categories.some((c, i) => i !== idx && c.slug === payload.slug)) {
    const err = new Error('Category slug already exists.');
    err.statusCode = 409;
    throw err;
  }
  db.categories[idx] = { ...db.categories[idx], ...payload, updatedAt: nowIso() };
  writeLocalDb(db);
  return db.categories[idx];
}

export async function deleteCategory(id) {
  if (isMongoConnected()) {
    return Category.findByIdAndDelete(id).lean();
  }
  const db = readLocalDb();
  const idx = db.categories.findIndex((c) => String(c._id) === String(id));
  if (idx === -1) return null;
  const [removed] = db.categories.splice(idx, 1);
  writeLocalDb(db);
  return removed;
}

// --- Products ---
export async function listProducts({
  category,
  collection,
  search,
  featured,
  stockStatus,
  sort = 'sortOrder',
  page = 1,
  limit = 12,
  includeInactive = false,
} = {}) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(50, Math.max(1, Number(limit) || 12));

  if (isMongoConnected()) {
    const filter = includeInactive ? {} : { active: true };
    if (featured !== undefined) filter.featured = featured === true || featured === 'true';
    if (stockStatus) filter.stockStatus = stockStatus;
    if (collection) filter.collection = new RegExp(`^${collection}$`, 'i');

    if (category) {
      const catDoc = await Category.findOne({
        $or: [{ slug: category.toLowerCase() }, { _id: category.match(/^[0-9a-fA-F]{24}$/) ? category : null }],
      }).lean();
      if (!catDoc) {
        return { items: [], total: 0, page: safePage, limit: safeLimit, totalPages: 1 };
      }
      filter.category = catDoc._id;
    }

    if (search) {
      const rx = new RegExp(search.trim(), 'i');
      filter.$or = [{ name: rx }, { shortDescription: rx }, { sku: rx }, { materials: rx }];
    }

    let sortObj = { sortOrder: 1, createdAt: -1 };
    if (sort === 'price_asc') sortObj = { price: 1, sortOrder: 1 };
    if (sort === 'price_desc') sortObj = { price: -1, sortOrder: 1 };
    if (sort === 'newest') sortObj = { createdAt: -1 };
    if (sort === 'name') sortObj = { name: 1 };

    const [items, total] = await Promise.all([
      Product.find(filter)
        .populate('category', 'name slug itemCountLabel')
        .sort(sortObj)
        .skip((safePage - 1) * safeLimit)
        .limit(safeLimit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    return {
      items,
      total,
      page: safePage,
      limit: safeLimit,
      totalPages: Math.max(1, Math.ceil(total / safeLimit)),
    };
  }

  const db = readLocalDb();
  let items = db.products.filter((p) => (includeInactive ? true : p.active));

  if (featured !== undefined) {
    const wantFeatured = featured === true || featured === 'true';
    items = items.filter((p) => Boolean(p.featured) === wantFeatured);
  }

  if (stockStatus) {
    items = items.filter((p) => p.stockStatus === stockStatus);
  }

  if (collection) {
    items = items.filter((p) => (p.collection || '').toLowerCase() === collection.toLowerCase());
  }

  if (category) {
    const cat = db.categories.find(
      (c) => c.slug === category.toLowerCase() || String(c._id) === String(category)
    );
    if (!cat) {
      return { items: [], total: 0, page: safePage, limit: safeLimit, totalPages: 1 };
    }
    items = items.filter((p) => String(p.category) === String(cat._id));
  }

  if (search) {
    const q = search.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.shortDescription || '').toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q) ||
        (p.materials || []).some((m) => m.toLowerCase().includes(q))
    );
  }

  items = [...items].sort((a, b) => {
    if (sort === 'price_asc') return (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER);
    if (sort === 'price_desc') return (b.price ?? -1) - (a.price ?? -1);
    if (sort === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
    if (sort === 'name') return a.name.localeCompare(b.name);
    return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
  });

  const total = items.length;
  const paged = items
    .slice((safePage - 1) * safeLimit, safePage * safeLimit)
    .map((p) => attachCategory(p, db.categories));

  return {
    items: paged,
    total,
    page: safePage,
    limit: safeLimit,
    totalPages: Math.max(1, Math.ceil(total / safeLimit)),
  };
}

export async function findProductBySlug(slug, { includeInactive = false } = {}) {
  if (isMongoConnected()) {
    const filter = includeInactive ? { slug } : { slug, active: true };
    return Product.findOne(filter).populate('category', 'name slug itemCountLabel').lean();
  }
  const db = readLocalDb();
  const product = db.products.find(
    (p) => p.slug === slug && (includeInactive ? true : p.active)
  );
  return product ? attachCategory(product, db.categories) : null;
}

export async function createProduct(payload) {
  if (isMongoConnected()) {
    const doc = await Product.create(payload);
    return Product.findById(doc._id).populate('category', 'name slug itemCountLabel').lean();
  }
  const db = readLocalDb();
  if (db.products.some((p) => p.slug === payload.slug || p.sku === payload.sku)) {
    const err = new Error('A product with this slug or SKU already exists.');
    err.statusCode = 409;
    throw err;
  }
  const created = { _id: genId(), ...payload, createdAt: nowIso(), updatedAt: nowIso() };
  db.products.push(created);
  writeLocalDb(db);
  return attachCategory(created, db.categories);
}

export async function updateProduct(id, payload) {
  if (isMongoConnected()) {
    return Product.findByIdAndUpdate(id, payload, { new: true, runValidators: true })
      .populate('category', 'name slug itemCountLabel')
      .lean();
  }
  const db = readLocalDb();
  const idx = db.products.findIndex((p) => String(p._id) === String(id));
  if (idx === -1) return null;
  db.products[idx] = { ...db.products[idx], ...payload, updatedAt: nowIso() };
  writeLocalDb(db);
  return attachCategory(db.products[idx], db.categories);
}

export async function deleteProduct(id) {
  if (isMongoConnected()) {
    return Product.findByIdAndDelete(id).lean();
  }
  const db = readLocalDb();
  const idx = db.products.findIndex((p) => String(p._id) === String(id));
  if (idx === -1) return null;
  const [removed] = db.products.splice(idx, 1);
  writeLocalDb(db);
  return removed;
}

// --- Collections ---
export async function listCollections({ includeUnpublished = false } = {}) {
  if (isMongoConnected()) {
    const filter = includeUnpublished ? {} : { published: true };
    return Collection.find(filter).sort({ sortOrder: 1, createdAt: -1 }).lean();
  }
  const db = readLocalDb();
  return db.collections
    .filter((c) => (includeUnpublished ? true : c.published))
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}

export async function createCollection(payload) {
  if (isMongoConnected()) return Collection.create(payload);
  const db = readLocalDb();
  const created = { _id: genId(), ...payload, createdAt: nowIso(), updatedAt: nowIso() };
  db.collections.push(created);
  writeLocalDb(db);
  return created;
}

export async function updateCollection(id, payload) {
  if (isMongoConnected()) {
    return Collection.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
  }
  const db = readLocalDb();
  const idx = db.collections.findIndex((c) => String(c._id) === String(id));
  if (idx === -1) return null;
  db.collections[idx] = { ...db.collections[idx], ...payload, updatedAt: nowIso() };
  writeLocalDb(db);
  return db.collections[idx];
}

export async function deleteCollection(id) {
  if (isMongoConnected()) return Collection.findByIdAndDelete(id).lean();
  const db = readLocalDb();
  const idx = db.collections.findIndex((c) => String(c._id) === String(id));
  if (idx === -1) return null;
  const [removed] = db.collections.splice(idx, 1);
  writeLocalDb(db);
  return removed;
}

// --- Articles ---
export async function listArticles({ includeUnpublished = false } = {}) {
  if (isMongoConnected()) {
    const filter = includeUnpublished ? {} : { published: true };
    return Article.find(filter).sort({ sortOrder: 1, createdAt: -1 }).lean();
  }
  const db = readLocalDb();
  return db.articles
    .filter((a) => (includeUnpublished ? true : a.published))
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}

export async function findArticleBySlug(slug, { includeUnpublished = false } = {}) {
  if (isMongoConnected()) {
    const filter = includeUnpublished ? { slug } : { slug, published: true };
    return Article.findOne(filter).lean();
  }
  const db = readLocalDb();
  return (
    db.articles.find((a) => a.slug === slug && (includeUnpublished ? true : a.published)) || null
  );
}

export async function createArticle(payload) {
  if (isMongoConnected()) return Article.create(payload);
  const db = readLocalDb();
  const created = { _id: genId(), ...payload, createdAt: nowIso(), updatedAt: nowIso() };
  db.articles.push(created);
  writeLocalDb(db);
  return created;
}

export async function updateArticle(id, payload) {
  if (isMongoConnected()) {
    return Article.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
  }
  const db = readLocalDb();
  const idx = db.articles.findIndex((a) => String(a._id) === String(id));
  if (idx === -1) return null;
  db.articles[idx] = { ...db.articles[idx], ...payload, updatedAt: nowIso() };
  writeLocalDb(db);
  return db.articles[idx];
}

export async function deleteArticle(id) {
  if (isMongoConnected()) return Article.findByIdAndDelete(id).lean();
  const db = readLocalDb();
  const idx = db.articles.findIndex((a) => String(a._id) === String(id));
  if (idx === -1) return null;
  const [removed] = db.articles.splice(idx, 1);
  writeLocalDb(db);
  return removed;
}

// --- Enquiries ---
export async function createEnquiry(payload) {
  if (isMongoConnected()) return Enquiry.create(payload);
  const db = readLocalDb();
  const created = {
    _id: genId(),
    ...payload,
    status: payload.status || 'new',
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  db.enquiries.unshift(created);
  writeLocalDb(db);
  return created;
}

export async function listEnquiries({ status } = {}) {
  if (isMongoConnected()) {
    const filter = status ? { status } : {};
    return Enquiry.find(filter).sort({ createdAt: -1 }).lean();
  }
  const db = readLocalDb();
  return db.enquiries
    .filter((e) => (status ? e.status === status : true))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function updateEnquiry(id, payload) {
  if (isMongoConnected()) {
    return Enquiry.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
  }
  const db = readLocalDb();
  const idx = db.enquiries.findIndex((e) => String(e._id) === String(id));
  if (idx === -1) return null;
  db.enquiries[idx] = { ...db.enquiries[idx], ...payload, updatedAt: nowIso() };
  writeLocalDb(db);
  return db.enquiries[idx];
}

// --- Newsletter ---
export async function subscribeNewsletter({ email, consent, source = 'homepage' }) {
  const normalized = String(email).toLowerCase().trim();
  if (isMongoConnected()) {
    const existing = await NewsletterSubscriber.findOne({ email: normalized });
    if (existing) {
      if (existing.status === 'active') {
        return { subscriber: existing.toObject(), alreadyActive: true };
      }
      existing.status = 'active';
      existing.consent = consent;
      existing.source = source;
      await existing.save();
      return { subscriber: existing.toObject(), alreadyActive: false, reactivated: true };
    }
    const created = await NewsletterSubscriber.create({
      email: normalized,
      consent,
      status: 'active',
      source,
    });
    return { subscriber: created.toObject(), alreadyActive: false };
  }

  const db = readLocalDb();
  const existing = db.subscribers.find((s) => s.email === normalized);
  if (existing) {
    if (existing.status === 'active') {
      return { subscriber: existing, alreadyActive: true };
    }
    existing.status = 'active';
    existing.consent = consent;
    existing.source = source;
    existing.updatedAt = nowIso();
    writeLocalDb(db);
    return { subscriber: existing, alreadyActive: false, reactivated: true };
  }

  const created = {
    _id: genId(),
    email: normalized,
    consent,
    status: 'active',
    source,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  db.subscribers.unshift(created);
  writeLocalDb(db);
  return { subscriber: created, alreadyActive: false };
}

export async function unsubscribeNewsletter(email) {
  const normalized = String(email).toLowerCase().trim();
  if (isMongoConnected()) {
    return NewsletterSubscriber.findOneAndUpdate(
      { email: normalized },
      { status: 'unsubscribed' },
      { new: true }
    ).lean();
  }
  const db = readLocalDb();
  const sub = db.subscribers.find((s) => s.email === normalized);
  if (!sub) return null;
  sub.status = 'unsubscribed';
  sub.updatedAt = nowIso();
  writeLocalDb(db);
  return sub;
}

export async function listSubscribers({ status } = {}) {
  if (isMongoConnected()) {
    const filter = status ? { status } : {};
    return NewsletterSubscriber.find(filter).sort({ createdAt: -1 }).lean();
  }
  const db = readLocalDb();
  return db.subscribers
    .filter((s) => (status ? s.status === status : true))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function updateSubscriber(id, payload) {
  if (isMongoConnected()) {
    return NewsletterSubscriber.findByIdAndUpdate(id, payload, { new: true }).lean();
  }
  const db = readLocalDb();
  const idx = db.subscribers.findIndex((s) => String(s._id) === String(id));
  if (idx === -1) return null;
  db.subscribers[idx] = { ...db.subscribers[idx], ...payload, updatedAt: nowIso() };
  writeLocalDb(db);
  return db.subscribers[idx];
}

export async function getDashboardStats() {
  const [productsRes, categories, enquiries, subscribers, collections, articles] = await Promise.all([
    listProducts({ includeInactive: true, limit: 1000 }),
    listCategories({ includeInactive: true }),
    listEnquiries(),
    listSubscribers(),
    listCollections({ includeUnpublished: true }),
    listArticles({ includeUnpublished: true }),
  ]);

  return {
    totalProducts: productsRes.total,
    activeProducts: productsRes.items.filter((p) => p.active).length,
    totalCategories: categories.length,
    totalEnquiries: enquiries.length,
    newEnquiries: enquiries.filter((e) => e.status === 'new').length,
    activeSubscribers: subscribers.filter((s) => s.status === 'active').length,
    totalCollections: collections.length,
    totalArticles: articles.length,
    storageMode: isMongoConnected() ? 'mongodb' : 'local-json-dev',
  };
}
