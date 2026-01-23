import { useSearchParams } from 'react-router-dom';
import { useItems } from './useItems';

export const useItemList = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get('query') || '';
    const nextToken = searchParams.get('nextToken') || '';
    const limit = parseInt(searchParams.get('limit') || '10', 10);

    const { data, isLoading, error } = useItems({ query, nextToken, limit });

    const handleSearch = (newQuery: string) => {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set('query', newQuery);
        newSearchParams.set('nextToken', '');
        setSearchParams(newSearchParams);
    };

    const handlePageChange = (nextToken: string) => {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set('nextToken', nextToken);
        setSearchParams(newSearchParams);
    };

    return {
        data,
        isLoading,
        error,
        searchQuery: query,
        nextToken,
        limit,
        handleSearch,
        handlePageChange,
    };
};
