import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    recipientKey: { type: String, default: 'public', index: true },
    type: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['transactional', 'security', 'marketing', 'announcement'],
      default: 'announcement',
    },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    body: { type: String, required: true, trim: true, maxlength: 500 },
    link: { type: String, trim: true, default: '/furniture' },
    priority: { type: String, enum: ['low', 'normal', 'high'], default: 'normal' },
    read: { type: Boolean, default: false },
    readAt: { type: Date, default: null },
    idempotencyKey: { type: String, unique: true, sparse: true },
  },
  { timestamps: true }
);

notificationSchema.index({ recipientKey: 1, createdAt: -1 });

export default mongoose.model('Notification', notificationSchema);
