export const ROUTES = {
    ITEMS: '/items',
    ITEM_DETAIL: '/items/:id',
    ITEM_NEW: '/items/new',
    ITEM_EDIT: '/items/:id/edit',
    HOME: '/',
} as const;

export const ROUTE_BUILDERS = {
    itemDetail: (id: string) => `/items/${id}`,
    itemEdit: (id: string) => `/items/${id}/edit`,
};

export const NAV_ROUTES = [
    { name: 'Items', path: '/items' },
    { name: 'Add Item', path: '/items/new' },
] as const;
