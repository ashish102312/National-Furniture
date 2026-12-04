import mongoose from 'mongoose';

const productImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    alt: { type: String, trim: true, default: '' },
    isPrimary: { type: Boolean, default: false },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    sku: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    shortDescription: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    collection: {
      type: String,
      trim: true,
      default: '',
    },
    price: {
      type: Number,
      min: 0,
      default: null,
    },
    compareAtPrice: {
      type: Number,
      min: 0,
      default: null,
    },
    currency: {
      type: String,
      default: 'INR',
      uppercase: true,
      trim: true,
    },
    images: {
      type: [productImageSchema],
      default: [],
    },
    materials: {
      type: [String],
      default: [],
    },
    dimensions: {
      type: String,
      trim: true,
      default: '',
    },
    finishOptions: {
      type: [String],
      default: [],
    },
    stockStatus: {
      type: String,
      enum: ['made-to-order', 'in-stock', 'limited', 'archived'],
      default: 'made-to-order',
    },
    leadTime: {
      type: String,
      trim: true,
      default: '4–6 weeks bespoke crafting',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    active: {
      type: Boolean,
      default: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    suppressReservedKeysWarning: true,
  }
);

productSchema.index({ active: 1, featured: 1, sortOrder: 1 });
productSchema.index({ category: 1, active: 1 });
productSchema.index({ name: 'text', shortDescription: 'text', materials: 'text' });

export default mongoose.model('Product', productSchema);
