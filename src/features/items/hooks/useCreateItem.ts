import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProductService } from '../../../services/api/productService';
import { itemKeys } from '../../../services/api/productService.queryKeys';
import { type Item } from '../schemas/item.schema';

const productService = new ProductService();

export const useCreateItem = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (item: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>) => productService.createProduct(item),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: itemKeys.all });
        },
    });
};
