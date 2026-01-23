import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { convertToWebP } from '@/lib/utils';
import { toast } from 'react-hot-toast';

interface MediaUploadProps {
    onFileSelect: (blob: Blob | null) => void;
    label: React.ReactNode;
    defaultImage?: string;
}

export const MediaUpload = ({ onFileSelect, label, defaultImage }: MediaUploadProps) => {
    const [preview, setPreview] = useState<string | null>(defaultImage || null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            toast.error('File size exceeds 5MB');
            return;
        }

        try {
            const webpBlob = await convertToWebP(file);
            const objectUrl = URL.createObjectURL(webpBlob);

            // Clean up old blob URL to prevent memory leaks
            if (preview?.startsWith('blob:')) {
                URL.revokeObjectURL(preview);
            }

            setPreview(objectUrl);
            onFileSelect(webpBlob);
        } catch (error) {
            console.error('Conversion error:', error);
            toast.error('Failed to process image.');
        }
    };

    const clearFile = () => {
        if (preview?.startsWith('blob:')) URL.revokeObjectURL(preview);
        setPreview(null);
        onFileSelect(null);
    };

    return (
        <div className="space-y-4">
            <Label>{label}</Label>

            {/* If preview exists (either blob or defaultImage URL), show the image */}
            {preview ? (
                <div className="relative w-40 h-40 border rounded-md overflow-hidden bg-muted flex items-center justify-center">
                    <img
                        src={preview}
                        alt="Preview"
                        className="object-cover w-full h-full"
                        onError={(e) => {
                            // This catches 403 or 404 errors from S3
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://placehold.co/400x400?text=No+Image';
                        }}
                    />
                    <Button type="button" variant="destructive" size="icon" className="absolute top-1 right-1 h-6 w-6" onClick={clearFile}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            ) : (
                <Input type="file" accept="image/*" onChange={handleFileChange} />
            )}
        </div>
    );
};
