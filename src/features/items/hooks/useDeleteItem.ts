import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProductService } from '../../../services/api/productService';
import { itemKeys } from '../../../services/api/productService.queryKeys';

const productService = new ProductService();

export const useDeleteItem = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => productService.deleteProduct(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: itemKeys.all });
        },
    });
};
