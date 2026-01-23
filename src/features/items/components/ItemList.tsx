import { ItemCard } from './ItemCard';
import { ItemListSkeleton } from './ItemListSkeleton';
import type { ItemFilters } from '../hooks/useItemFilters';
import { Button } from '@/components/ui/button';
import { useItems } from '../hooks/useItems';

interface ItemListProps {
    filters: ItemFilters;
    onFiltersChange: (filters: Partial<ItemFilters>) => void;
}

export const ItemList = ({ filters, onFiltersChange }: ItemListProps) => {
    const { data, isLoading, error } = useItems(filters);

    if (isLoading) {
        return <ItemListSkeleton />;
    }

    if (error) {
        throw error;
    }

    return (
        <>
            {data?.items.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-muted-foreground">No items found</p>
                    {filters.query && (
                        <Button variant="link" onClick={() => onFiltersChange({ query: '' })} className="mt-2">
                            Clear search
                        </Button>
                    )}
                </div>
            ) : (
                <>
                    <div className="space-y-4">
                        {data?.items.map((item: any) => (
                            <ItemCard key={item.id} item={item} />
                        ))}
                    </div>

                    {/*Todo: fix pagination */}
                    {/*{data && data.total > 0 && (
                        <Pagination
                            page={filters.page}
                            limit={filters.limit}
                            total={data.total}
                            totalPages={data.totalPages}
                            hasNext={data.hasNext}
                            hasPrev={data.hasPrev}
                            onPageChange={(page) => onFiltersChange({ page })}
                            onLimitChange={(limit) => onFiltersChange({ limit, page: 1 })}
                        />
                    )}*/}
                </>
            )}
        </>
    );
};
