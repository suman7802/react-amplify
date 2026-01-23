import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Package, DollarSign, BarChart3 } from 'lucide-react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

import { ItemImage } from './ItemImage';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useDeleteItem } from '../hooks/useDeleteItem';
import toast from 'react-hot-toast';
import type { Item } from '../schemas/item.schema';
import { getPublicImageUrl } from '@/lib/utils';

export const ItemDetail = ({ item }: { item: Item }) => {
    const navigate = useNavigate();

    const imageUrl = getPublicImageUrl(item.id!);
    const { mutate, isPending } = useDeleteItem();

    const onConfirmDelete = () => {
        mutate(item.id!, {
            onSuccess: () => {
                toast.success('Item deleted successfully');
                navigate('/items');
            },
            onError: () => {
                toast.error('Failed to delete item');
            },
        });
    };

    const onClickEdit = () => {
        navigate(`/items/${item.id}/edit`);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column - Images */}
                <div>
                    <ItemImage image={imageUrl} alt={item.name} />
                </div>

                {/* Right Column - Details */}
                <div className="space-y-6">
                    <div>
                        <div className="flex items-center justify-between">
                            <div>
                                <Badge variant="secondary" className="mb-2">
                                    {item.category}
                                </Badge>
                                <h1 className="text-3xl font-bold tracking-tight">{item.name}</h1>
                            </div>

                            <div>
                                <Button variant="outline" className="m-4" onClick={onClickEdit}>
                                    Edit
                                </Button>

                                {/*Modal to delete item */}
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="destructive">Delete</Button>
                                    </AlertDialogTrigger>

                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Delete this item?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action cannot be undone. This will permanently delete the item and remove it from the
                                                system.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>

                                        <AlertDialogFooter>
                                            <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>

                                            <AlertDialogAction
                                                onClick={onConfirmDelete}
                                                disabled={isPending}
                                                className="bg-destructive text-white hover:bg-destructive/90"
                                            >
                                                {isPending ? 'Deleting...' : 'Confirm Delete'}
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-4">
                            <span className="text-3xl font-bold">${item.price.toFixed(2)}</span>
                            {item.stock > 0 ? (
                                <Badge variant="outline" className="bg-green-50 text-green-700">
                                    In Stock ({item.stock} available)
                                </Badge>
                            ) : (
                                <Badge variant="outline" className="bg-red-50 text-red-700">
                                    Out of Stock
                                </Badge>
                            )}
                        </div>
                    </div>

                    <Separator />

                    {/* Description */}
                    <div>
                        <h2 className="text-lg font-semibold mb-2">Description</h2>
                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>

                    <Separator />

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <Card>
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <Package className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Category</p>
                                        <p className="font-medium">{item.category}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-blue-100">
                                        <BarChart3 className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Stock Status</p>
                                        <p className="font-medium">{item.stock > 10 ? 'High' : item.stock > 0 ? 'Low' : 'None'}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-green-100">
                                        <Calendar className="h-5 w-5 text-green-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Created</p>
                                        <p className="font-medium">{new Date(item.createdAt || new Date()).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-purple-100">
                                        <DollarSign className="h-5 w-5 text-purple-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Last Updated</p>
                                        <p className="font-medium">{new Date(item.updatedAt || new Date()).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Stock Warning */}
                    {item.stock > 0 && item.stock <= 5 && (
                        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                            <p className="text-sm text-amber-800">⚠️ Only {item.stock} item(s) left in stock. Order soon!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
