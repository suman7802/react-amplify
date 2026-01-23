import { ItemList } from '../components/ItemList';
import { ItemSearch } from '../components/ItemSearch';
import { useItemFilters } from '../hooks/useItemFilters';

export const ItemListPage = () => {
    const { filters, updateFilters } = useItemFilters();

    return (
        <>
            <div className="space-y-6 md:px-16">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <h1 className="text-2xl font-semibold">Items</h1>
                    <ItemSearch value={filters.query} onChange={(query) => updateFilters({ query })} />
                </div>

                <ItemList filters={filters} onFiltersChange={updateFilters} />
            </div>
        </>
    );
};
