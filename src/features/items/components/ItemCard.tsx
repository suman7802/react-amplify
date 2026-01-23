import { Link } from 'react-router-dom';
import { ROUTE_BUILDERS } from '@/routes/routes.constants';
import type { Item } from '../schemas/item.schema';
import { getPublicImageUrl } from '@/lib/utils';

export const ItemCard = ({ item }: { item: Item }) => {
    const imageUrl = getPublicImageUrl(item.id!);

    return (
        <Link to={ROUTE_BUILDERS.itemDetail(item.id!)} className="block group">
            <div className="flex items-center gap-3 p-3 hover:bg-gray-200 rounded-lg bg-gray-100 transition-colors">
                {/* Small square image */}
                <div className="w-20 h-20 shrink-0">
                    <div className="w-full h-full bg-linear-to-br from-gray-50 to-gray-100 rounded overflow-hidden">
                        <img src={imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                        <div>
                            <h4 className="text-xl font-medium text-gray-900 truncate">{item.name}</h4>
                            <p className="text-sm text-gray-500 truncate">{item.category}</p>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">${item.price.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};
