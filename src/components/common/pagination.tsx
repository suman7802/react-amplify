import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface IPaginationProps {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
    onPageChange: (page: number) => void;
    onLimitChange: (limit: number) => void;
}

export const Pagination = ({ page, limit, total, totalPages, hasNext, hasPrev, onPageChange, onLimitChange }: IPaginationProps) => {
    return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
                Showing {(page - 1) * limit + 1} to {Math.min(page * limit, total)} of {total} items
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-sm">Rows per page:</span>
                    <Select value={String(limit)} onValueChange={(value) => onLimitChange(Number(value))}>
                        <SelectTrigger className="w-20">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {[5, 10, 20, 50].map((size) => (
                                <SelectItem key={size} value={String(size)}>
                                    {size}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => onPageChange(page - 1)} disabled={!hasPrev}>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <span className="text-sm">
                        Page {page} of {totalPages || 1}
                    </span>

                    <Button variant="outline" size="icon" onClick={() => onPageChange(page + 1)} disabled={!hasNext}>
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
};
