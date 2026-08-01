import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../provider/AuthContext';
import { useContext, useEffect } from 'react';
import toast from 'react-hot-toast';
const Register = () => {
    const { user, signInWithGoogle, createUser, updateUserProfile, loading } = useContext(AuthContext);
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
            navigate(from, { replace: true });

            toast.success('Google Sign-In successful!');

        } catch (error) {
            console.error('Google Sign-In Error:', error);
            toast.error('Google Sign-In failed. Please try again.');
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;
        const photoUrl = form.photoUrl.value;

        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasMinLength = password.length >= 6;

        if (!hasUppercase || !hasLowercase || !hasMinLength) {
            toast.error('Password must include uppercase, lowercase, and at least 6 characters.');
            return;
        }

        try {
            await createUser(email, password);
            await updateUserProfile(name, photoUrl);
            toast.success('Registration successful!');
            navigate(from, { replace: true });
        } catch (error) {
            console.error('Registration Error:', error);
            toast.error('Registration failed. Please try again.');
        }
    };
    if (user || loading) return;
    return (
        <div className='min-h-[calc(100vh-5rem)] bg-linear-to-br from-slate-50 via-slate-100 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center py-12 px-4'>
            <div className='relative w-full max-w-6xl overflow-hidden rounded-4xl border border-slate-200/70 bg-white/95 shadow-[0_35px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-950/95 dark:shadow-[0_35px_80px_rgba(0,0,0,0.35)]'>
                <div className='pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/20'></div>
                <div className='pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/15'></div>

                <div className='relative grid gap-6 lg:grid-cols-[1fr_0.95fr]'>
                    <div className='p-8 sm:p-10 lg:p-12'>
                        <div className='mb-8 space-y-4'>
                            <span className='inline-flex rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'>Volunteer Portal</span>
                            <div className='space-y-3'>
                                <h1 className='text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl'>Sign Up to your account</h1>
                                <p className='max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300'>Access your volunteer dashboard, track opportunities, and connect with impact-driven causes in one place.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className='space-y-6'>
                            <div className='space-y-2'>
                                <label className='block text-sm font-medium text-slate-700 dark:text-slate-300'>Full Name</label>
                                <input
                                    type='text'
                                    id='name'
                                    autoComplete='name'
                                    name='name'
                                    placeholder='John Doe'
                                    required
                                    className='w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                />
                            </div>
                            <div className='space-y-2'>
                                <label className='block text-sm font-medium text-slate-700 dark:text-slate-300'>Email address</label>
                                <input
                                    type='email'
                                    id='email'
                                    autoComplete='email'
                                    name='email'

                                    placeholder='you@example.com'
                                    required
                                    className='w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                />
                            </div>
                            <div className='space-y-2'>
                                <label className='block text-sm font-medium text-slate-700 dark:text-slate-300'>PhotoUrl</label>
                                <input
                                    type='text'

                                    name='photoUrl'
                                    placeholder='https://example.com/photo.jpg'

                                    className='w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                />
                            </div>

                            <div className='space-y-2'>
                                <div className='flex items-center justify-between'>
                                    <label className='text-sm font-medium text-slate-700 dark:text-slate-300'>Password</label>
                                </div>
                                <div className='relative'>
                                    <input
                                        type='password'

                                        name='password'
                                        placeholder='Enter your password'
                                        required
                                        className='w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 pr-20 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    />
                                    {/* <button
                                        type='button'
                                        onClick=''
                                        className='absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                                    >

                                    </button> */}
                                </div>
                            </div>

                            <button
                                type='submit'
                                className='inline-flex w-full items-center justify-center rounded-3xl bg-emerald-700 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-emerald-700/25 transition hover:bg-emerald-800'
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
                            className='mt-6 flex w-full items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                        >
                            <span className='flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-inner dark:bg-slate-800'>
                                <svg viewBox='0 0 24 24' className='h-4 w-4' xmlns='http://www.w3.org/2000/svg'>
                                    <path fill='#EA4335' d='M12 11.5v3.9h5.6c-.2 1.4-1.5 4.1-5.6 4.1-3.4 0-6.2-2.8-6.2-6.2s2.8-6.2 6.2-6.2c1.9 0 3.2.8 3.9 1.5l2.7-2.6C17.4 3.7 14.9 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12S6.8 21.5 12 21.5c5.5 0 9.6-3.9 9.6-9.5 0-.6-.1-1.1-.2-1.6H12z' />
                                </svg>
                            </span>
                            Continue with Google
                        </button>

                        <div className='mt-6 text-center text-sm text-slate-600 dark:text-slate-400'>
                            Already have an account? <Link to='/login' className='font-semibold text-emerald-600 dark:text-emerald-400'>Login</Link>
                        </div>
                    </div>

                    <div className='relative hidden overflow-hidden rounded-4xl bg-linear-to-br from-emerald-700 via-slate-800 to-cyan-600 p-10 text-white shadow-2xl shadow-emerald-700/25 lg:block'>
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
    );
};

export default Register;
