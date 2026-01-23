import { generateClient } from 'aws-amplify/data';
import type { ProductSchema } from '../../amplify/data/resource';

export const amplifyClient = generateClient<ProductSchema>();
