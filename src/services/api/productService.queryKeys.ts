import type { ItemFilters } from '@/features/items/hooks/useItemFilters';

export const itemKeys = {
    all: ['items'] as const,
    lists: () => [...itemKeys.all, 'list'] as const,
    list: (filters: ItemFilters) => [...itemKeys.lists(), filters] as const,
    detail: (id: number) => [...itemKeys.all, id] as const,
    item: (id: number) => [...itemKeys.all, id] as const,
};
