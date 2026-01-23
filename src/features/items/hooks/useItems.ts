import { useQuery } from '@tanstack/react-query';
import { ProductService } from '../../../services/api/productService';
import { itemKeys } from '../../../services/api/productService.queryKeys';
import type { ItemFilters } from './useItemFilters';

const productService = new ProductService();

export const useItems = (filters: ItemFilters) =>
    useQuery({
        queryKey: itemKeys.list(filters),
        queryFn: () => productService.listProducts(filters),
        staleTime: 5 * 60 * 1000,
    });
