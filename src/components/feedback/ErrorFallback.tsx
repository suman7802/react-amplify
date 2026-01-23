export const ErrorFallback = () => {
    return (
        <div className="flex h-screen items-center justify-center">
            <div className="text-center space-y-2">
                <h1 className="text-xl font-semibold">Something went wrong</h1>
                <p className="text-muted-foreground">Please refresh the page or try again later.</p>
            </div>
        </div>
    );
};
