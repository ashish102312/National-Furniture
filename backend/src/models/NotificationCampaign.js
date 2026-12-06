import mongoose from 'mongoose';

const notificationCampaignSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 140 },
    category: {
      type: String,
      enum: ['announcement', 'marketing', 'transactional'],
      default: 'announcement',
    },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    body: { type: String, required: true, trim: true, maxlength: 500 },
    link: { type: String, trim: true, default: '/furniture' },
    status: { type: String, enum: ['draft', 'published', 'cancelled'], default: 'published' },
    createdBy: { type: String, default: 'admin' },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model('NotificationCampaign', notificationCampaignSchema);
