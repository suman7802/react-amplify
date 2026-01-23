import { useState } from 'react';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';

import { ItemForm } from '../components/ItemForm';
import { useCreateItem } from '../hooks/useCreateItem';
import { MediaUpload } from '@/components/common/mediaUpload';
import { itemSchema, type Item } from '../schemas/item.schema';
import { useUploadProductImage } from '../hooks/useUploadProductImage';

export const AddItemPage = () => {
    const navigate = useNavigate();
    const { mutateAsync: createItem, isPending: isCreating } = useCreateItem();
    const { mutateAsync: uploadImage, isPending: isUploading } = useUploadProductImage();

    const [imageBlob, setImageBlob] = useState<Blob | null>(null);

    const form = useForm<Omit<Item, 'id' | 'createdAt' | 'updatedAt'>>({
        resolver: zodResolver(itemSchema),
        defaultValues: {
            name: '',
            category: '',
            price: 0,
            description: '',
            stock: 0,
        },
    });

    const handleSubmit = async (data: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>) => {
        try {
            const newItem = await createItem(data);

            if (imageBlob && newItem?.id) {
                await uploadImage({
                    productId: newItem.id,
                    file: imageBlob,
                });
            }

            toast.success(`Item created successfully.`);
            navigate(-1);
        } catch (error) {
            console.error(error);
            toast.error(`Something went wrong. Please check the logs.`);
        }
    };

    return (
        <>
            <div className="container mx-auto py-10">
                <div className="max-w-2xl mx-auto space-y-6">
                    <h1 className="text-3xl font-bold mb-6">Add New Item</h1>
                    <MediaUpload label={<label>Product Image (Max 5MB)</label>} onFileSelect={setImageBlob} />
                    <ItemForm form={form} onSubmit={handleSubmit} isSubmitting={isCreating || isUploading} />
                </div>
            </div>
        </>
    );
};
