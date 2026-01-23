import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ItemDetail } from '../components/ItemDetail';
import { ItemDetailSkeleton } from '../components/ItemDetailSkeleton';
import { useItem } from '../hooks/useItem';
import type { Item } from '../schemas/item.schema';

export const ItemDetailPage = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const { data: item, isLoading, error } = useItem(id || '');

    const handleBack = () => {
        navigate(-1);
    };

    if (isLoading) {
        return <ItemDetailSkeleton />;
    }

    if (error || !item) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-2xl font-bold mb-4">Item Not Found</h1>
                <p className="text-muted-foreground mb-6">The item you're looking for doesn't exist or has been removed.</p>
                <Button onClick={handleBack}>Back to Items</Button>
            </div>
        );
    }

    return (
        <div className="relative">
            {/* Back Button */}
            <div className="container mx-auto px-4 py-4">
                <Button variant="ghost" onClick={handleBack} className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Items
                </Button>
            </div>

            <ItemDetail item={item as Item} />
        </div>
    );
};
