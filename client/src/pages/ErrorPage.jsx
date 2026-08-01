import { Link } from 'react-router-dom';

const ErrorPage = () => {
    return (
        <div className='flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 dark:bg-slate-950'>
            <div className='w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl shadow-slate-200/70 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20'>
                <p className='text-sm font-semibold uppercase tracking-[0.35em] text-emerald-600'>404</p>
                <h1 className='mt-4 text-4xl font-semibold text-slate-900 dark:text-white'>Page not found</h1>
                <p className='mt-4 text-base leading-7 text-slate-600 dark:text-slate-300'>The page you are looking for might have moved or no longer exists.</p>
                <Link to='/' className='mt-8 inline-flex rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800'>Back to home</Link>
            </div>
        </div>
    );
};

export default ErrorPage;