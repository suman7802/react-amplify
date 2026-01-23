import { NAV_ROUTES } from '@/routes/routes.constants';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

export const Header = () => {
    const location = useLocation();

    return (
        <header className="w-full border-b bg-white shadow-sm">
            <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
                <Link to="/" className="text-xl font-bold">
                    Product Management
                </Link>

                <nav className="flex space-x-4 items-center">
                    {NAV_ROUTES.map((route) => {
                        const isActive = location.pathname === route.path;
                        return (
                            <Link
                                key={route.path}
                                to={route.path}
                                className={cn(
                                    'hover:text-gray-900 px-3 py-2 rounded inline-flex items-center',
                                    isActive ? 'text-blue-600 font-semibold' : 'text-gray-700'
                                )}
                            >
                                {route.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
};
