import type { ItemFilters } from '@/features/items/hooks/useItemFilters';
import type { Item } from '@/features/items/schemas/item.schema';
import { amplifyClient } from '@/lib/amplifyClient';
import type { PartialDeep } from 'type-fest';
import { uploadData, remove } from 'aws-amplify/storage';

export class ProductService {
    /**
     * CREATE - Add new product
     * GraphQL Mutation: createProduct
     */
    async createProduct(input: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>) {
        try {
            if (input.price < 0) {
                throw new Error('Price cannot be negative');
            }

            if (input.stock < 0) {
                throw new Error('Stock cannot be negative');
            }

            const { data, errors } = await amplifyClient.models.Product.create(input);

            if (errors || !data) {
                throw new Error(errors?.[0]?.message || 'Failed to create product');
            }

            console.log('product added: ', data);

            return data;
        } catch (error) {
            console.error('❌ Create product error:', error);
            throw error;
        }
    }

    /**
     * READ ONE - Get product by ID
     * GraphQL Query: getProduct
     */
    async getProductById(id: string) {
        try {
            const { data, errors } = await amplifyClient.models.Product.get({ id });

            if (errors) {
                throw new Error(errors[0].message);
            }

            return data;
        } catch (error) {
            console.error('❌ Get product error:', error);
            throw error;
        }
    }

    /**
     * READ ALL - List all products with optional pagination
     * GraphQL Query: listProducts
     */
    async listProducts(pagination?: ItemFilters) {
        try {
            const { data, errors, nextToken } = await amplifyClient.models.Product.list({
                limit: pagination?.limit || 100,
                nextToken: pagination?.nextToken || undefined,
                filter: pagination?.query ? { name: { contains: pagination.query } } : undefined,
            });

            if (errors) {
                throw new Error(errors[0].message);
            }

            return {
                items: data,
                nextToken: nextToken || null,
            };
        } catch (error) {
            console.error('❌ List products error:', error);
            throw error;
        }
    }

    /**
     * UPDATE - Modify existing product
     * GraphQL Mutation: updateProduct
     */
    async updateProduct(id: string, input: PartialDeep<Omit<Item, 'id' | 'createdAt'>>) {
        try {
            const { data, errors } = await amplifyClient.models.Product.update({ id, ...input });

            if (errors || !data) {
                throw new Error(errors?.[0]?.message || 'Failed to update product');
            }

            console.log('✅ Product updated:', data);
            return data;
        } catch (error) {
            console.error('❌ Update product error:', error);
            throw error;
        }
    }

    /**
     * DELETE - Remove product
     * GraphQL Mutation: deleteProduct
     */
    async deleteProduct(id: string): Promise<void> {
        try {
            const { errors } = await amplifyClient.models.Product.delete({ id });

            if (errors) {
                throw new Error(errors[0].message);
            }

            console.log('✅ Product deleted:', id);
        } catch (error) {
            console.error('❌ Delete product error:', error);
            throw error;
        }
    }

    /**
     * Uploads a product image to a predictable S3 path
     * Path: products/{productId}/main.webp
     */
    async uploadProductImage(productId: string, file: Blob) {
        try {
            const result = await uploadData({
                path: `products/${productId}/main.webp`,
                data: file,
                options: {
                    contentType: 'image/webp',
                },
            }).result;

            console.log('✅ Image uploaded to S3:', result);
            return result;
        } catch (error) {
            console.error('❌ S3 Upload Error:', error);
            throw error;
        }
    }

    /**
     * Optional: Delete the folder/image when a product is removed
     */
    async deleteProductImage(productId: string) {
        try {
            await remove({ path: `products/${productId}/main.webp` });
        } catch (error) {
            console.error('❌ S3 Delete Error:', error);
        }
    }
}
