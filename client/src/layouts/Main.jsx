import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Main = () => {
    const location = useLocation();

    useEffect(() => {
        const routeTitles = {
            '/': 'Home',
            '/login': 'Login',
            '/register': 'Register',
            '/need-volunteer': 'Need Volunteers',
            '/add-posted-tasks': 'Add Volunteer Post',
            '/my-posted-tasks': 'My Posts',
            '/my-volunteer-requests': 'My Requests',
            '/for-volunteer-requests': 'Volunteer Requests',
        };

        const title = routeTitles[location.pathname]
            || (location.pathname.startsWith('/volunteer/') ? 'Volunteer Details'
                : location.pathname.startsWith('/update-task/') ? 'Update Volunteer Post'
                    : 'Volunteer Link');
        document.title = `${title} | Volunteer Link`;
    }, [location.pathname]);

    return (
        <div className='app-shell flex min-h-screen flex-col'>
            <div className='mb-2'>
                <Navbar />
            </div>
            <div className='grow'>
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

export default Main;
