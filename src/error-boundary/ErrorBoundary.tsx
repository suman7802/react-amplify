import { Component, type ReactNode } from 'react';
import { ErrorFallback } from '@/components/feedback/ErrorFallback';

type State = {
    hasError: boolean;
};

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
    state: State = { hasError: false };

    static getDerivedStateFromError(): State {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return <ErrorFallback />;
        }
        return this.props.children;
    }
}
