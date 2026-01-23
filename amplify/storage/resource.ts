import { defineStorage } from '@aws-amplify/backend';

export const storage = defineStorage({
    name: 'productMedia',
    access: (allow) => ({
        // 'products/{entity_id}/*': [allow.authenticated.to(['read', 'write', 'delete'])],

        // Allows everyone
        'products/*': [allow.guest.to(['read', 'write', 'delete'])],
    }),
});
