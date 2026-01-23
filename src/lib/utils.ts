import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { storage } from '../../amplify_outputs.json';
import { getUrl } from 'aws-amplify/storage';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/**
 * Converts an image file to WebP format with 0.8 quality
 * @param file The image file to convert
 * @returns A Promise that resolves to the converted WebP file as a Blob
 */
export const convertToWebP = (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target?.result as string;

            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;

                const ctx = canvas.getContext('2d');
                ctx?.drawImage(img, 0, 0);

                // Convert to webp with 0.8 quality
                canvas.toBlob(
                    (blob) => {
                        if (blob) resolve(blob);
                        else reject(new Error('Conversion failed'));
                    },
                    'image/webp',
                    0.8
                );
            };
        };
    });
};

/**
 * Dynamically constructs the S3 Public URL based on the current environment
 */
export const getPublicImageUrl = (productId: string) => {
    const bucketName = storage.bucket_name;
    const region = storage.aws_region;

    const baseUrl = `https://${bucketName}.s3.${region}.amazonaws.com`;
    const path = `products/${productId}/main.webp`;

    return `${baseUrl}/${path}`;
};

/**
 * Note: require async call
 * Dynamically constructs the S3 Private URL based on the current environment
 * @param productId
 * @returns The S3 Private URL for the given product ID
 */
export const getProductImageUrl = async (productId: string) => {
    try {
        const result = await getUrl({
            path: `products/${productId}/main.webp`,
            options: {
                expiresIn: 3600,
            },
        });
        return result.url.toString();
    } catch (error) {
        return '/placeholder.webp';
    }
};
