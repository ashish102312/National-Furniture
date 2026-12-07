import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    productSlug: { type: String, required: true, index: true },
    authorName: { type: String, required: true, trim: true, maxlength: 80 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 800 },
  },
  { timestamps: true }
);

export const Review = mongoose.model('Review', reviewSchema);
