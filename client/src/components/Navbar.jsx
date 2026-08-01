import { NavLink, Link } from 'react-router-dom'
import { useContext, useState } from 'react'
import logo from '/public/logo.png'
import { AuthContext } from '../provider/AuthContext'
import toast from 'react-hot-toast'
import ThemeToggle from '../theme/ThemeToggle'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { user, logOut } = useContext(AuthContext)
    const userName = user?.displayName || user?.email?.split('@')[0] || 'User'
    const userPhoto = user?.photoURL || 'https://i.ibb.co/2KZLhQG/default-profile.png'

    const handleLogout = async () => {
        try {
            await logOut(); // Call the logOut function from AuthContext
            toast.success('Logout successful!');
        } catch (error) {
            console.error('Logout Error:', error);
            toast.error('Logout failed. Please try again.');
        }
    };




    return (
        <div className='sticky top-0 z-40 mx-auto border-b px-4 py-2 shadow-sm backdrop-blur md:px-6 theme-surface'>
            <div className='container relative mx-auto flex items-center justify-between gap-3'>
                <div className='flex-none'>
                    <Link to='/' className='flex items-center gap-2 rounded-xl py-1'>
                        <img src={logo} alt="VolunteerLink Logo" className='h-9 w-9 object-contain sm:h-10 sm:w-10' />
                        <span className='hidden text-base font-bold tracking-tight text-emerald-800 sm:inline dark:text-emerald-300'>VolunteerLink</span>
                    </Link>
                </div>

                <div className='hidden md:flex md:flex-1 md:justify-center'>
                    <ul className='menu menu-horizontal px-1 gap-1'>
                        <li>
                            <NavLink
                                to='/'
                                className={({ isActive }) =>
                                    isActive
                                        ? 'rounded-md px-2 py-1 text-emerald-600 font-semibold border-b-2 border-emerald-600'
                                        : 'rounded-md px-2 py-1 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-300'
                                }
                            >
                                Home
                            </NavLink>
                        </li>
                        {!user && (
                            <li>
                                <NavLink
                                    to='/login'
                                    className={({ isActive }) =>
                                        isActive
                                            ? 'rounded-md px-2 py-1 text-emerald-600 font-semibold border-b-2 border-emerald-600'
                                            : 'rounded-md px-2 py-1 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-300'
                                    }
                                >
                                    Login
                                </NavLink>
                            </li>
                        )}
                        <li>
                            <NavLink
                                to='/need-volunteer'
                                className={({ isActive }) =>
                                    isActive
                                        ? 'rounded-md px-2 py-1 text-emerald-600 font-semibold border-b-2 border-emerald-600'
                                        : 'rounded-md px-2 py-1 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-300'
                                }
                            >
                                Need Volunteer
                            </NavLink>
                        </li>
                    </ul>
                </div>

            {/* Mobile Menu Button */}
            <div className='flex-none md:hidden'>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label='Toggle navigation menu'
                    aria-expanded={isOpen}
                    className='inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900'
                >
                    <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d={isOpen ? 'M6 18 18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h7'} />
                    </svg>
                </button>
            </div>

            <div className='hidden flex-none items-center gap-2 md:flex'>
                <ThemeToggle />
                {/* Desktop Avatar Dropdown */}
                {
                    user ? (
                        <div className='dropdown dropdown-end'>
                            <button
                                tabIndex={0}
                                title={userName}
                                className='animated-profile-border group flex max-w-56 items-center gap-3 rounded-full bg-white px-2.5 py-2 shadow-sm transition hover:bg-emerald-50 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-emerald-100 dark:bg-slate-950 dark:hover:bg-slate-900 dark:focus:ring-emerald-500/20'
                            >
                                <div className='h-10 w-10 overflow-hidden rounded-full ring-2 ring-emerald-100 transition group-hover:ring-emerald-300 dark:ring-slate-700 dark:group-hover:ring-emerald-500/50'>
                                    <img
                                        referrerPolicy='no-referrer'
                                        alt='User Profile Photo'
                                        src={userPhoto}
                                        className='h-full w-full object-cover'
                                    />
                                </div>
                                <span className='min-w-0 text-left'>
                                    <span className='block max-w-28 truncate text-sm font-semibold leading-5 text-slate-800 dark:text-slate-100'>
                                        {userName}
                                    </span>
                                    <span className='block text-xs leading-4 text-slate-500 dark:text-slate-400'>
                                        My Profile
                                    </span>
                                </span>
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    viewBox='0 0 24 24'
                                    fill='none'
                                    stroke='currentColor'
                                    strokeWidth='2'
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    className='h-4 w-4 flex-none text-slate-500 transition group-focus:rotate-180 group-hover:text-emerald-600 dark:text-slate-400'
                                >
                                    <path d='m6 9 6 6 6-6' />
                                </svg>
                            </button>
                            <ul
                                tabIndex={0}
                                className='dropdown-content z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/60 dark:border-slate-700 dark:bg-slate-950 dark:shadow-black/30'
                            >
                                <li className='mb-2 flex items-center gap-3 border-b border-slate-100 px-3 py-3 dark:border-slate-800'>
                                    <img
                                        referrerPolicy='no-referrer'
                                        alt='User Profile Photo'
                                        src={userPhoto}
                                        className='h-11 w-11 rounded-full object-cover'
                                    />
                                    <div className='min-w-0'>
                                        <p className='truncate text-sm font-semibold text-slate-900 dark:text-white'>{userName}</p>
                                        <p className='truncate text-xs text-slate-500 dark:text-slate-400'>{user.email}</p>
                                    </div>
                                </li>
                                <li>
                                    <Link to='/my-posted-tasks' className='rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-emerald-300'>
                                        Manage My Posts
                                    </Link>
                                </li>
                                <li>
                                    <Link to='/my-volunteer-requests' className='rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-emerald-300'>
                                        My Applications
                                    </Link>
                                </li>
                                <li>
                                    <Link to='/add-posted-tasks' className='rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-emerald-300'>
                                        Add Volunteer Post
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to='/for-volunteer-requests'
                                        className='rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-emerald-300'

                                    >
                                        Volunteer Requests
                                    </Link>
                                </li>
                                <li className='mt-2 border-t border-slate-100 pt-2 dark:border-slate-800'>
                                    <button onClick={handleLogout} className='w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-slate-900'>
                                        Logout
                                    </button>
                                </li>

                            </ul>
                        </div>
                    ) : (
                        <Link to='/login' className='btn btn-primary border-none bg-emerald-700 hover:bg-emerald-800'>
                            Login
                        </Link>
                    )
                }
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className='absolute right-0 top-full z-40 mt-3 w-[calc(100vw-2rem)] max-w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-200/70 md:hidden dark:border-slate-700 dark:bg-slate-950 dark:shadow-black/30'>
                    <div className='mb-2 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3 dark:bg-slate-900'>
                        <span className='text-sm font-semibold text-slate-700 dark:text-slate-200'>Theme</span>
                        <ThemeToggle />
                    </div>
                    {user && (
                        <div className='mb-2 flex items-center gap-3 rounded-xl bg-emerald-50 px-3 py-3 dark:bg-slate-900'>
                            <img
                                referrerPolicy='no-referrer'
                                alt='User Profile Photo'
                                src={userPhoto}
                                className='h-11 w-11 flex-none rounded-full object-cover ring-2 ring-white dark:ring-slate-700'
                            />
                            <div className='min-w-0'>
                                <p className='truncate text-sm font-semibold text-slate-900 dark:text-white'>{userName}</p>
                                <p className='truncate text-xs text-slate-500 dark:text-slate-400'>{user.email}</p>
                            </div>
                        </div>
                    )}

                    <ul className='menu menu-vertical w-full gap-1 p-1'>
                        <li>
                            <NavLink
                                to='/'
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `block rounded-xl px-3 py-2.5 text-sm transition-all duration-200 hover:bg-emerald-50 dark:hover:bg-slate-900 ${isActive ? 'bg-emerald-50 font-semibold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300' : 'text-slate-700 hover:text-emerald-600'
                                    }`
                                }
                            >
                                Home
                            </NavLink>
                        </li>
                        {!user && (
                            <li>
                                <NavLink
                                    to='/login'
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) =>
                                        `block rounded-xl px-3 py-2.5 text-sm transition-all duration-200 hover:bg-emerald-50 dark:hover:bg-slate-900 ${isActive ? 'bg-emerald-50 font-semibold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300' : 'text-slate-700 hover:text-emerald-600'
                                        }`
                                    }
                                >
                                    Login
                                </NavLink>
                            </li>
                        )}
                        <li>
                            <NavLink
                                to='/need-volunteer'
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `block rounded-xl px-3 py-2.5 text-sm transition-all duration-200 hover:bg-emerald-50 dark:hover:bg-slate-900 ${isActive ? 'bg-emerald-50 font-semibold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300' : 'text-slate-700 hover:text-emerald-600'
                                    }`
                                }
                            >
                                Need Volunteer
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to='/my-posted-tasks'
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `block rounded-xl px-3 py-2.5 text-sm transition-all duration-200 hover:bg-emerald-50 dark:hover:bg-slate-900 ${isActive ? 'bg-emerald-50 font-semibold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300' : 'text-slate-700 hover:text-emerald-600'
                                    }`
                                }
                            >
                                My Posted Tasks
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to='/my-volunteer-requests'
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `block rounded-xl px-3 py-2.5 text-sm transition-all duration-200 hover:bg-emerald-50 dark:hover:bg-slate-900 ${isActive ? 'bg-emerald-50 font-semibold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300' : 'text-slate-700 hover:text-emerald-600'
                                    }`
                                }
                            >
                                My Applications
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to='/for-volunteer-requests'
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `block rounded-xl px-3 py-2.5 text-sm transition-all duration-200 hover:bg-emerald-50 dark:hover:bg-slate-900 ${isActive ? 'bg-emerald-50 font-semibold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300' : 'text-slate-700 hover:text-emerald-600'
                                    }`
                                }
                            >
                                Volunteer Requests
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to='/add-posted-tasks'
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `block rounded-xl px-3 py-2.5 text-sm transition-all duration-200 hover:bg-emerald-50 dark:hover:bg-slate-900 ${isActive ? 'bg-emerald-50 font-semibold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300' : 'text-slate-700 hover:text-emerald-600'
                                    }`
                                }
                            >
                                Add Volunteer Task
                            </NavLink>
                        </li>
                        {user && (
                            <li className='mt-2 border-t border-slate-100 pt-2 dark:border-slate-800'>
                                <button
                                    onClick={() => {
                                        setIsOpen(false)
                                        handleLogout()
                                    }}
                                    className='block w-full rounded-xl bg-emerald-50 px-3 py-2.5 text-center text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:bg-slate-900 dark:text-emerald-300'
                                >
                                    Logout
                                </button>
                            </li>
                        )}
                    </ul>
                </div>
            )}
        </div>
        </div >
    )
}

export default Navbar
