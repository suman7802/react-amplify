import { ErrorBoundary } from '@/error-boundary/ErrorBoundary';
import type { ReactNode } from 'react';

export const ErrorBoundaryProvider = ({ children }: { children: ReactNode }) => {
    return (
        <>
            <ErrorBoundary>{children}</ErrorBoundary>
        </>
    );
};
