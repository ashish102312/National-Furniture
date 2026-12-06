import mongoose from 'mongoose';

const notificationPreferenceSchema = new mongoose.Schema(
  {
    recipientKey: { type: String, required: true, unique: true, default: 'public' },
    channels: {
      in_app: { type: Boolean, default: true },
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
    },
    categories: {
      order_updates: { type: Boolean, default: true },
      security: { type: Boolean, default: true },
      announcements: { type: Boolean, default: true },
      marketing: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

export default mongoose.model('NotificationPreference', notificationPreferenceSchema);
