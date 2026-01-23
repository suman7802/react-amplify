import { ZoomIn } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

interface ItemImageProps {
    image: string;
    alt?: string;
}

export const ItemImage = ({ image, alt = 'Product image' }: ItemImageProps) => {
    if (!image) {
        return (
            <div className="aspect-square w-full rounded-lg bg-muted flex items-center justify-center">
                <span className="text-muted-foreground">No image</span>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
                <Dialog>
                    <DialogTrigger asChild>
                        <button className="absolute inset-0 flex items-center justify-center group">
                            <img
                                src={image}
                                alt={`${alt}`}
                                className="h-full w-full object-cover transition-transform group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                            <ZoomIn className="absolute right-4 top-4 h-8 w-8 text-white/0 group-hover:text-white/80 transition-colors" />
                        </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl p-0 overflow-hidden">
                        <img src={image} alt={`${alt}`} className="w-full h-auto max-h-[80vh] object-contain" />
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
};
