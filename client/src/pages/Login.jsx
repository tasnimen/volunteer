import { useContext, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../provider/AuthContext';
import { toast } from 'react-hot-toast';

const Login = () => {
    const { user, signInWithGoogle, signIn, loading } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state || '/'; // Default redirect path if no state is provided



    useEffect(() => {
        if (user) {
            navigate(from, { replace: true });
        }
    }, [user, navigate, from]);

    const handleGoogleSignIn = async () => {
        try {
            await signInWithGoogle();
            toast.success('Google Sign-In successful!');
            navigate(from, { replace: true });
            // Redirect to home page after successful login
        } catch (error) {
            console.error('Google Sign-In Error:', error);
            toast.error('Google Sign-In failed. Please try again.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        try {            // Call the signIn function from AuthContext
            await signIn(email, password);
            navigate(from, { replace: true });

            toast.success('Login successful!');
        } catch (error) {
            console.error('Sign-In Error:', error);
            toast.error('Login failed. Please try again.');
        }
    };

    if (user || loading) return null

    return (
        <div className='flex min-h-[calc(100vh-5rem)] items-center justify-center bg-[#f4f8f5] px-4 py-12 dark:bg-slate-950'>
            <div className='reference-card relative w-full max-w-md overflow-hidden dark:border-slate-700 dark:bg-slate-950'>

                <div className='relative'>
                    <div className='p-7 sm:p-9'>
                        <div className='mb-7 space-y-3 text-center'>
                            <span className='inline-flex rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'>Welcome back</span>
                            <div className='space-y-3'>
                                <h1 className='text-2xl font-bold tracking-tight text-slate-950 dark:text-white'>Login to continue</h1>
                                <p className='text-sm text-slate-600 dark:text-slate-300'>Join your community of volunteers.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className='space-y-6'>
                            <div className='space-y-2'>
                                <label className='block text-sm font-medium text-slate-700 dark:text-slate-300'>Email address</label>
                                <input
                                    type='email'

                                    autoComplete='email'
                                    name='email'

                                    placeholder='you@example.com'
                                    required
                                    className='reference-input w-full px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                                />
                            </div>

                            <div className='space-y-2'>
                                <label className='text-sm font-medium text-slate-700 dark:text-slate-300'>Password</label>
                                <div className='relative'>
                                    <input
                                        type='password'

                                        name='password'
                                        placeholder='Enter your password'
                                        required
                                        className='reference-input w-full px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                                    />
                                </div>
                            </div>

                            <button
                                type='submit'
                                className='inline-flex w-full items-center justify-center rounded-md bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800'
                            >
                                Continue
                            </button>
                        </form>

                        <div className='mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400'>
                            <span className='h-px flex-1 bg-slate-200 dark:bg-slate-700' />
                            or continue with
                            <span className='h-px flex-1 bg-slate-200 dark:bg-slate-700' />
                        </div>

                        <button
                            onClick={handleGoogleSignIn}
                            type='button'
                            className='mt-5 flex w-full items-center justify-center gap-3 rounded-md border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                        >
                            <span className='flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-inner dark:bg-slate-800'>
                                <svg viewBox='0 0 24 24' className='h-4 w-4' xmlns='http://www.w3.org/2000/svg'>
                                    <path fill='#EA4335' d='M12 11.5v3.9h5.6c-.2 1.4-1.5 4.1-5.6 4.1-3.4 0-6.2-2.8-6.2-6.2s2.8-6.2 6.2-6.2c1.9 0 3.2.8 3.9 1.5l2.7-2.6C17.4 3.7 14.9 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12S6.8 21.5 12 21.5c5.5 0 9.6-3.9 9.6-9.5 0-.6-.1-1.1-.2-1.6H12z' />
                                </svg>
                            </span>
                            Continue with Google
                        </button>

                        <div className='mt-6 text-center text-sm text-slate-600 dark:text-slate-400'>
                            New to Volunteer Link? <Link to='/register' className='font-semibold text-emerald-600 dark:text-emerald-400'>Create an account</Link>
                        </div>
                    </div>

                    <div className='relative hidden overflow-hidden rounded-4xl bg-linear-to-br from-emerald-700 via-slate-800 to-cyan-600 p-10 text-white shadow-2xl shadow-emerald-700/25'>
                        <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_42%)]' />
                        <div className='relative h-full'>
                            <div className='mb-8'>
                                <p className='text-sm font-semibold uppercase tracking-[0.35em] text-emerald-100/85'>Empower your impact</p>
                                <h2 className='mt-6 text-3xl font-semibold leading-tight sm:text-4xl'>Make volunteering easier with one dashboard.</h2>
                            </div>

                            <ul className='space-y-5'>
                                <li className='rounded-[1.75rem] border border-white/15 bg-white/10 p-5'>
                                    <p className='text-sm font-semibold text-white'>Discover local causes</p>
                                    <p className='mt-2 text-sm text-emerald-100/90'>Find events, teams and organizations that need your skills.</p>
                                </li>
                                <li className='rounded-[1.75rem] border border-white/15 bg-white/10 p-5'>
                                    <p className='text-sm font-semibold text-white'>Track every opportunity</p>
                                    <p className='mt-2 text-sm text-emerald-100/90'>Manage applications and follow up with just a few clicks.</p>
                                </li>
                                <li className='rounded-[1.75rem] border border-white/15 bg-white/10 p-5'>
                                    <p className='text-sm font-semibold text-white'>Build your network</p>
                                    <p className='mt-2 text-sm text-emerald-100/90'>Connect with causes, volunteers, and community leaders.</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login;
