import { NotFound } from '../components/NotFound';

/**
 * Global 404/Not Found Page
 * - Used as fallback route
 * - Can be used in ErrorBoundary
 * - Handles both route-level and component-level 404s
 */
export const NotFoundPage = () => {
    return <NotFound />;
};
