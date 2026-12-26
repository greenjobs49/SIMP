import mongoose from 'mongoose';
const { Schema, model } = mongoose;

export const User = model('User', new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['superadmin', 'editor'], default: 'editor' }
}, { timestamps: true }));

export const Content = model('Content', new Schema({
  wpId: { type: Number, index: true },
  type: { type: String, enum: ['post', 'page'], default: 'post' },
  status: { type: String, enum: ['draft', 'pending', 'published'], default: 'published' },
  title: { type: String, required: true },
  slug: { type: String, required: true, index: true },
  html: String,
  excerpt: String,
  publishedAt: Date,
  categories: [{ _id: false, name: String, slug: String }],
  featuredImage: String,
  seo: { title: String, description: String },
  elementorData: String
}, { timestamps: true, collection: 'content' }));

export const Subscriber = model('Subscriber', new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  consentAt: { type: Date, default: Date.now }
}));

export const Ad = model('Ad', new Schema({
  title: String, image: String, link: String, placement: String,
  active: { type: Boolean, default: true }
}));

export const Payment = model('Payment', new Schema({
  orderId: { type: String, unique: true }, paymentId: String,
  item: String, amount: Number,
  status: { type: String, default: 'created' }
}, { timestamps: true }));

export const Enquiry = model('Enquiry', new Schema({
  name: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, maxlength: 200 },
  phone: { type: String, maxlength: 20 },
  message: { type: String, required: true, maxlength: 3000 },
  handled: { type: Boolean, default: false }
}, { timestamps: true }));

export const Setting = model('Setting', new Schema({
  key: { type: String, unique: true }, value: Schema.Types.Mixed
}));

export const Redirect = model('Redirect', new Schema({
  from: { type: String, required: true, unique: true },
  to: { type: String, required: true },
  code: { type: Number, enum: [301, 302], default: 301 }
}));
