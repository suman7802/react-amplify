import { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

interface ItemImageGalleryProps {
    images: string[];
    alt?: string;
}

export const ItemImageGallery = ({ images, alt = 'Product image' }: ItemImageGalleryProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!images || images.length === 0) {
        return (
            <div className="aspect-square w-full rounded-lg bg-muted flex items-center justify-center">
                <span className="text-muted-foreground">No image</span>
            </div>
        );
    }

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
                <Dialog>
                    <DialogTrigger asChild>
                        <button className="absolute inset-0 flex items-center justify-center group">
                            <img
                                src={images[currentIndex]}
                                alt={`${alt} ${currentIndex + 1}`}
                                className="h-full w-full object-cover transition-transform group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                            <ZoomIn className="absolute right-4 top-4 h-8 w-8 text-white/0 group-hover:text-white/80 transition-colors" />
                        </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl p-0 overflow-hidden">
                        <img
                            src={images[currentIndex]}
                            alt={`${alt} ${currentIndex + 1}`}
                            className="w-full h-auto max-h-[80vh] object-contain"
                        />
                    </DialogContent>
                </Dialog>

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <>
                        <Button variant="secondary" size="icon" className="absolute left-4 top-1/2 -translate-y-1/2" onClick={goToPrevious}>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button variant="secondary" size="icon" className="absolute right-4 top-1/2 -translate-y-1/2" onClick={goToNext}>
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </>
                )}

                {/* Image Counter */}
                {images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-sm text-white">
                        {currentIndex + 1} / {images.length}
                    </div>
                )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all ${
                                currentIndex === index
                                    ? 'border-primary ring-2 ring-primary/20'
                                    : 'border-transparent hover:border-muted-foreground'
                            }`}
                        >
                            <img src={image} alt={`${alt} thumbnail ${index + 1}`} className="h-full w-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
