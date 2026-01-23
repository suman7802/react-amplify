import { z } from 'zod';

export const itemSchema = z.object({
    name: z.string().min(1, 'Name is required').max(100),
    category: z.string().min(1, 'Category is required').max(50),
    price: z.number().positive('Price must be positive').min(0.01, 'Price must be at least 0.01'),
    description: z.string().max(500).optional(),
    imageUrl: z.string().url('Invalid URL').max(200).optional(),
    stock: z.number().int('Stock must be an integer').nonnegative('Stock must be non-negative'),

    id: z.string().optional(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
});

export type Item = z.infer<typeof itemSchema>;
