import { cn } from '@/lib/utils';

type Props = {
    className?: string;
};

export const Skeleton = ({ className }: Props) => {
    return <div className={cn('animate-pulse rounded-md bg-gray-100', className)} />;
};
