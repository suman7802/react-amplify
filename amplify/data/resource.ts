import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const productSchema = a.schema({
    Product: a
        .model({
            name: a.string().required(),
            category: a.string().required(),
            price: a.float().required(),
            description: a.string(),
            imageUrl: a.string(),
            stock: a.integer().required().default(0),
        })
        .authorization((allow) => [
            allow.publicApiKey(), // for unauthenticated user
            // allow.authenticated() // for authenticated user
        ]),
});

export type ProductSchema = ClientSchema<typeof productSchema>;

export const data = defineData({
    schema: productSchema,
    authorizationModes: {
        defaultAuthorizationMode: 'apiKey',
        apiKeyAuthorizationMode: {
            expiresInDays: 30,
        },
    },
});
