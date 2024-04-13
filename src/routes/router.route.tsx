import { Navigate } from 'react-router-dom';

import { BaseLayout } from 'src/layouts';
import { lazy } from 'react';
import path from 'path';
import SuspenseLoader from './SuspenseLoader.route';

const HomePage = SuspenseLoader(lazy(() => import('src/pages/Home/Home.page')));
const AdminPage = SuspenseLoader(lazy(() => import('src/pages/Admin/Admin.page')));
const Error = SuspenseLoader(lazy(() => import('src/pages/Error/Error.page')));
const RegisterPage = SuspenseLoader(lazy(() => import('src/pages/Register/Register.page')));
const AboutPage = SuspenseLoader(lazy(() => import('src/pages/About/About.page')));
const AuthenticationPage = SuspenseLoader(lazy(() => import('src/pages/Authentication/Authentication.page')));
const StudentPage = SuspenseLoader(lazy(() => import('src/pages/Student/Student.page')));
const StudentIdPage = SuspenseLoader(lazy(() => import('src/pages/StudentId/StudentId.page')));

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
                path: 'login',
                element: <AuthenticationPage />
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
    },
    {
        path: '',
        element: user?.title === process.env.REACT_APP_ADMIN_KEY ? <BaseLayout /> : <Navigate to="/" />,
        children: [
            {
                path: 'admin',
                element: <AdminPage />,
            },
            {
                path: 'register',
                element: <RegisterPage />
            },
            {
                path: 'student',
                element: <StudentPage />
            },
            {
                path: 'student/:id',
                element: <StudentIdPage />
            },
            {
                path: '*',
                element: <Error />
            },
        ]
    }
];
