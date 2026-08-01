import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Main from '../layouts/Main';
import Register from '../pages/Register';
import ViewDetails from '../pages/ViewDetails';
import ErrorPage from '../pages/ErrorPage';
import AddVolunteerTask from '../components/AddVolunteerTask';
import MyPostedTask from '../pages/MyPostedTask';
import UpdateTask from '../pages/UpdateTask';
import PrivateRoute from './PrivateRoute';
import MyRequest from '../pages/MyRequest';
import VolunteerRequest from '../pages/VolunteerRequest';
import NeedVolunteer from '../pages/NeedVolunteer';
import { buildApiUrl } from '../utils/api';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Main />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />,
                loader: async () => {
                    const response = await fetch(buildApiUrl('/volunteer-posts?upcoming=true&limit=6'));
                    return response.json();
                },
            },
            {
                path: 'login',
                element: <Login />,
            },
            {
                path: 'register',
                element: <Register />,
            },
            {
                path: 'need-volunteer',
                element: <NeedVolunteer />,
            },
            {
                path: '/volunteer/:id',
                element: <PrivateRoute><ViewDetails /></PrivateRoute>,
                loader: async ({ params }) => {
                    const response = await fetch(buildApiUrl(`/volunteer/${params.id}`), {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem('volunteer-link-token')}`,
                        },
                    });
                    return response.json();
                },
            },
            {
                path: 'add-posted-tasks',
                element: <PrivateRoute><AddVolunteerTask /></PrivateRoute>,
            },
            {
                path: 'my-posted-tasks',
                element: <PrivateRoute><MyPostedTask /></PrivateRoute>,
            },
            {
                path: 'update-task/:id',
                element: <PrivateRoute><UpdateTask /></PrivateRoute>,
                loader: async ({ params }) => {
                    const response = await fetch(buildApiUrl(`/volunteer/${params.id}`), {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem('volunteer-link-token')}`,
                        },
                    });
                    return response.json();
                },
            },
            {
                path: 'my-volunteer-requests',
                element: <PrivateRoute><MyRequest /></PrivateRoute>,
            },
            {
                path: 'for-volunteer-requests',
                element: <PrivateRoute><VolunteerRequest /></PrivateRoute>,
            },
        ],
    },
]);

export default router;
