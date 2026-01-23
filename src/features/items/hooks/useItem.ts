import { useQuery } from '@tanstack/react-query';
import { ProductService } from '../../../services/api/productService';
import { itemKeys } from '../../../services/api/productService.queryKeys';

const productService = new ProductService();

export const useItem = (id: string) =>
    useQuery({
        queryKey: itemKeys.detail(Number(id)),
        queryFn: () => productService.getProductById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
    });
