import { Skeleton } from '@/components/feedback/Skeleton';
import { cn } from '@/lib/utils';

interface EditItemFormSkeletonProps {
    className?: string;
}

export const EditItemFormSkeleton = ({ className }: EditItemFormSkeletonProps) => {
    return (
        <div className="mx-auto w-full max-w-2xl">
            <div className={cn('space-y-6', className)}>
                {/* Name */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-3 w-48" />
                </div>

                {/* Category */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-3 w-56" />
                </div>

                {/* Price */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-3 w-40" />
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-3 w-64" />
                </div>

                {/* Image URL */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-3 w-72" />
                </div>

                {/* Stock */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-3 w-56" />
                </div>

                {/* Submit */}
                <Skeleton className="h-10 w-36" />
            </div>
        </div>
    );
};
