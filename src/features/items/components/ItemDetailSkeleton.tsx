import { Skeleton } from '@/components/feedback/Skeleton';
import { Separator } from '@/components/ui/separator';

export const ItemDetailSkeleton = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column - Images Skeleton */}
                <div className="space-y-4">
                    <Skeleton className="aspect-square w-full rounded-lg" />
                    <div className="flex gap-2">
                        {[1, 2, 3].map((i) => (
                            <Skeleton key={i} className="h-20 w-20 rounded-md" />
                        ))}
                    </div>
                </div>

                {/* Right Column - Details Skeleton */}
                <div className="space-y-6">
                    <div>
                        <Skeleton className="h-6 w-24 mb-2" />
                        <Skeleton className="h-10 w-3/4 mb-4" />
                        <div className="flex items-center gap-4">
                            <Skeleton className="h-8 w-32" />
                            <Skeleton className="h-6 w-40" />
                        </div>
                    </div>

                    <Separator />

                    <div>
                        <Skeleton className="h-6 w-32 mb-2" />
                        <Skeleton className="h-20 w-full" />
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <Skeleton key={i} className="h-20 rounded-lg" />
                        ))}
                    </div>

                    <Separator />

                    <div className="flex gap-4">
                        <Skeleton className="h-12 flex-1" />
                        <Skeleton className="h-12 flex-1" />
                    </div>
                </div>
            </div>
        </div>
    );
};
