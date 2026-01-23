import { Toaster } from 'react-hot-toast';
import { AppRoutes } from './AppRoutes';

export const App = () => {
    return (
        <>
            <AppRoutes />
            <Toaster />
        </>
    );
};
