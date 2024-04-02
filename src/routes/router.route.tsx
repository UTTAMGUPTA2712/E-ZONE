import { Navigate } from 'react-router-dom';

import { BaseLayout } from 'src/layouts';
import { lazy } from 'react';
import SuspenseLoader from './SuspenseLoader.route';

const HomePage = SuspenseLoader(lazy(() => import('src/pages/Home/Home.page')));
const AdminPage = SuspenseLoader(lazy(() => import('src/pages/Admin/Admin.page')));
const Error = SuspenseLoader(lazy(() => import('src/pages/Error/Error.page')));
const RegisterPage = SuspenseLoader(lazy(() => import('src/pages/Register/Register.page')));
const AboutPage = SuspenseLoader(lazy(() => import('src/pages/About/About.page')));

export const routes = (user: any) => [
    {
        path: '',
        element: <BaseLayout />,
        children: [
            {
                path: '/',
                element: <HomePage />
            },
            {
                path: 'admin',
                element: user?.title === process.env.REACT_APP_ADMIN_KEY ? <AdminPage /> : <Navigate to="/" />,
            },
            {
                path: 'register',
                element: <RegisterPage />
            },
            {
                path: 'about',
                element: <AboutPage />
            },
            {
                path: '*',
                element: <Error />
            },
        ]
    }
];
