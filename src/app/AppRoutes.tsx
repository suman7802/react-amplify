import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '@/routes/routes.constants';
import { ItemListPage } from '@/features/items';
import MainLayout from '@/components/layout/mainLayout';
import { ItemDetailPage } from '@/features/items/pages/ItemDetailPage';
import { NotFoundPage } from '@/features/misc/pages/NotFoundPage';
import { AddItemPage } from '@/features/items/pages/AddItemPage';
import { EditItemPage } from '@/features/items/pages/EditItemPage';

export const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Navigate to={ROUTES.ITEMS} replace />} />
                <Route path={ROUTES.ITEM_DETAIL} element={<ItemDetailPage />} />
                <Route path={ROUTES.ITEM_NEW} element={<AddItemPage />} />

                <Route path={ROUTES.ITEM_EDIT} element={<EditItemPage />} />

                {/* putting it after all item routs for avoid conflicts */}
                <Route path={ROUTES.ITEMS} element={<ItemListPage />} />

                {/*Not found*/}
                <Route path={'*'} element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
};
