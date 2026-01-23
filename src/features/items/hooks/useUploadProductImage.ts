import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProductService } from '../../../services/api/productService';
import { itemKeys } from '../../../services/api/productService.queryKeys';

const productService = new ProductService();

export const useUploadProductImage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ productId, file }: { productId: string; file: Blob }) => {
            return productService.uploadProductImage(productId, file);
        },
        onSuccess: (_data, variables) => {
            // We invalidate the specific item query so the UI reflects the new image
            queryClient.invalidateQueries({
                queryKey: itemKeys.item(Number(variables.productId)),
            });

            // Also invalidate the list so the thumbnail updates
            queryClient.invalidateQueries({
                queryKey: itemKeys.all,
            });
        },
    });
};
