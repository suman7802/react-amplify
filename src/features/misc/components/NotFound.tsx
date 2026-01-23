import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/routes/routes.constants';
import { Home, ArrowLeft, Search } from 'lucide-react';

export const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-white to-gray-50 px-4">
            <div className="max-w-md w-full text-center space-y-8 py-12">
                {/* 404 Number */}
                <div className="relative">
                    <div className="text-9xl font-bold text-gray-900 opacity-5">404</div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-6xl font-bold text-gray-900">404</div>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                    <h1 className="text-3xl font-semibold text-gray-900">Page not found</h1>
                    <p className="text-gray-600 text-lg">Sorry, we couldn't find the page you're looking for.</p>
                    <p className="text-gray-500">The page might have been moved, deleted, or perhaps you mistyped the URL.</p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Button asChild size="lg" className="flex-1">
                        <Link to={ROUTES.HOME}>
                            <Home className="mr-2 h-5 w-5" />
                            Back to Home
                        </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="flex-1" onClick={() => window.history.back()}>
                        <ArrowLeft className="mr-2 h-5 w-5" />
                        Go Back
                    </Button>
                </div>

                {/* Search Suggestion */}
                <div className="pt-8 border-t border-gray-200">
                    <p className="text-sm text-gray-500 mb-3">Can't find what you're looking for?</p>
                    <Button variant="ghost" asChild className="text-gray-600">
                        <Link to={ROUTES.ITEMS} className="flex items-center gap-2">
                            <Search className="h-4 w-4" />
                            Browse All Items
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
};
