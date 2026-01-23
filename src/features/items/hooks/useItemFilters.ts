import { useSearchParams } from 'react-router-dom';
import { useCallback, useMemo } from 'react';

export interface ItemFilters {
    query: string;
    nextToken: string;
    limit: number;
}

const DEFAULT_FILTERS: ItemFilters = {
    query: '',
    nextToken: '',
    limit: 5,
};

export const useItemFilters = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const filters = useMemo(() => {
        return {
            query: searchParams.get('query') || DEFAULT_FILTERS.query,
            nextToken: searchParams.get('nextToken') || DEFAULT_FILTERS.nextToken,
            limit: Number(searchParams.get('limit')) || DEFAULT_FILTERS.limit,
        };
    }, [searchParams]);

    const updateFilters = useCallback(
        (updates: Partial<ItemFilters>) => {
            const newParams = new URLSearchParams(searchParams);

            Object.entries(updates).forEach(([key, value]) => {
                if (value === undefined || value === '' || value === DEFAULT_FILTERS[key as keyof ItemFilters]) {
                    newParams.delete(key);
                } else {
                    newParams.set(key, String(value));
                }
            });

            if (updates.query !== undefined && updates.query !== filters.query) {
                newParams.set('page', '1');
            }

            setSearchParams(newParams, { replace: true });
        },
        [searchParams, filters.query, setSearchParams]
    );

    const resetFilters = useCallback(() => {
        setSearchParams({}, { replace: true });
    }, [setSearchParams]);

    return {
        filters,
        updateFilters,
        resetFilters,
    };
};
