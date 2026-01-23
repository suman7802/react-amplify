import type { ReactNode } from 'react';

import { ErrorBoundaryProvider } from './ErrorBoundaryProvider';
import { QueryProvider } from './QueryProvider';

type Props = {
    children: ReactNode;
};

export const AppProviders = ({ children }: Props) => {
    return (
        <ErrorBoundaryProvider>
            <QueryProvider>{children}</QueryProvider>
        </ErrorBoundaryProvider>
    );
};
