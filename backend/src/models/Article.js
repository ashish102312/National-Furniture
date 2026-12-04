import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      trim: true,
      default: 'Craftsmanship',
    },
    author: {
      type: String,
      trim: true,
      default: 'NFI Editorial Desk',
    },
    readTime: {
      type: String,
      trim: true,
      default: '5 min read',
    },
    summary: {
      type: String,
      trim: true,
      default: '',
    },
    body: {
      type: String,
      trim: true,
      default: '',
    },
    coverImage: {
      type: String,
      trim: true,
      default: '',
    },
    published: {
      type: Boolean,
      default: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

articleSchema.index({ published: 1, sortOrder: 1, createdAt: -1 });

export default mongoose.model('Article', articleSchema);
