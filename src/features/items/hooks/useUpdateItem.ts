import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProductService } from '../../../services/api/productService';
import { itemKeys } from '../../../services/api/productService.queryKeys';
import type { Item } from '../schemas/item.schema';

const productService = new ProductService();

export const useUpdateItem = (id: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (item: Omit<Item, 'id' | 'createdAt'>) => {
            return productService.updateProduct(id, item);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: itemKeys.item(Number(id)) });
        },
    });
};
