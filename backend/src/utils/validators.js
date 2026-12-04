import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required (at least 2 characters).').max(120),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(25)
    .regex(/^[+\d\s()-]{7,25}$/, 'Phone number contains invalid characters.'),
  email: z
    .union([z.string().trim().email('Please enter a valid email address.'), z.literal('')])
    .optional()
    .default(''),
  interest: z.string().trim().min(2, 'Please select what you are interested in.').max(120),
  projectType: z.string().trim().max(120).optional().default(''),
  budget: z.string().trim().max(120).optional().default(''),
  timeline: z.string().trim().max(120).optional().default(''),
  preferredStudio: z.string().trim().max(120).optional().default(''),
  preferredDate: z.string().trim().max(60).optional().default(''),
  message: z.string().trim().max(2000).optional().default(''),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Please confirm communication consent to submit your enquiry.' }),
  }),
  sourcePage: z.string().trim().max(120).optional().default('/'),
});

export const enquiryStatusSchema = z.object({
  status: z.enum(['new', 'contacted', 'qualified', 'closed']).optional(),
  adminNotes: z.string().trim().max(2000).optional(),
});

export const newsletterSubscribeSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Please accept email updates consent before subscribing.' }),
  }),
  source: z.string().trim().max(80).optional().default('homepage'),
});

export const newsletterUnsubscribeSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
});

export const categoryPayloadSchema = z.object({
  name: z.string().trim().min(2, 'Category name is required.').max(100),
  slug: z.string().trim().optional(),
  description: z.string().trim().max(500).optional().default(''),
  image: z.string().trim().max(500).optional().default(''),
  itemCountLabel: z.string().trim().max(60).optional().default(''),
  active: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export const productPayloadSchema = z.object({
  name: z.string().trim().min(2, 'Product name is required.').max(160),
  slug: z.string().trim().optional(),
  sku: z.string().trim().min(2, 'SKU is required.').max(60),
  shortDescription: z.string().trim().max(300).optional().default(''),
  description: z.string().trim().max(4000).optional().default(''),
  category: z.string().trim().min(1, 'Category is required.'),
  collection: z.string().trim().max(120).optional().default(''),
  price: z.union([z.coerce.number().min(0), z.null(), z.literal('')]).optional(),
  compareAtPrice: z.union([z.coerce.number().min(0), z.null(), z.literal('')]).optional(),
  currency: z.string().trim().max(6).optional().default('INR'),
  images: z
    .array(
      z.object({
        url: z.string().trim().min(1),
        alt: z.string().trim().optional().default(''),
        isPrimary: z.boolean().optional().default(false),
      })
    )
    .optional()
    .default([]),
  materials: z.array(z.string().trim()).optional().default([]),
  dimensions: z.string().trim().max(200).optional().default(''),
  finishOptions: z.array(z.string().trim()).optional().default([]),
  stockStatus: z.enum(['made-to-order', 'in-stock', 'limited', 'archived']).optional().default('made-to-order'),
  leadTime: z.string().trim().max(120).optional().default('4–6 weeks bespoke crafting'),
  featured: z.boolean().optional().default(false),
  active: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export const collectionPayloadSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().optional(),
  subtitle: z.string().trim().max(200).optional().default(''),
  season: z.string().trim().max(80).optional().default('Signature Edit'),
  summary: z.string().trim().max(500).optional().default(''),
  body: z.string().trim().max(4000).optional().default(''),
  coverImage: z.string().trim().max(500).optional().default(''),
  highlights: z.array(z.string().trim()).optional().default([]),
  published: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export const articlePayloadSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: z.string().trim().optional(),
  category: z.string().trim().max(80).optional().default('Craftsmanship'),
  author: z.string().trim().max(100).optional().default('NFI Editorial Desk'),
  readTime: z.string().trim().max(40).optional().default('5 min read'),
  summary: z.string().trim().max(500).optional().default(''),
  body: z.string().trim().max(10000).optional().default(''),
  coverImage: z.string().trim().max(500).optional().default(''),
  published: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().optional().default(0),
});
