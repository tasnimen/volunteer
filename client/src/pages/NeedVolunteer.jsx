import { useEffect, useMemo, useState } from 'react';
import useAxiosSecure from '../hooks/useAxiosSecure';
import { Link } from 'react-router-dom';

const NeedVolunteer = () => {
    const [posts, setPosts] = useState([]);
    const [search, setSearch] = useState('');
    const [layout, setLayout] = useState('grid');
    const [loading, setLoading] = useState(true);

    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                const { data } = await axiosSecure.get('/volunteer-posts', {
                    params: { search },
                });
                setPosts(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [search, axiosSecure]);

    const filteredPosts = useMemo(() => posts, [posts]);

    return (
        <section className='min-h-screen bg-slate-50 px-4 py-10 dark:bg-slate-950 sm:px-6 lg:px-8'>
            <div className='mx-auto max-w-7xl'>
                <div className='mb-8 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 lg:flex-row lg:items-end lg:justify-between'>
                    <div>
                        <p className='text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600'>Volunteer opportunities</p>
                        <h1 className='mt-2 text-3xl font-semibold text-slate-900 dark:text-white'>Find a cause that matches your energy</h1>
                        <p className='mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300'>Browse community needs, filter by title, and step forward when the timing feels right.</p>
                    </div>
                    <div className='flex flex-col gap-3 sm:flex-row'>
                        <input
                            type='search'
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder='Search by title...'
                            className='h-11 w-full rounded-full border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-emerald-500/20 sm:min-w-72'
                        />
                        <button
                            type='button'
                            onClick={() => setLayout(layout === 'grid' ? 'table' : 'grid')}
                            className='inline-flex h-11 items-center justify-center rounded-full bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800'
                        >
                            {layout === 'grid' ? 'Switch to table' : 'Switch to cards'}
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className='flex min-h-[40vh] items-center justify-center'>
                        <div className='flex items-center gap-3 rounded-full border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-emerald-700 shadow-sm dark:border-emerald-900/50 dark:bg-slate-950 dark:text-emerald-300'>
                            <span className='h-3 w-3 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent'></span>
                            Loading volunteer needs...
                        </div>
                    </div>
                ) : filteredPosts.length === 0 ? (
                    <div className='rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900'>
                        <h2 className='text-xl font-semibold text-slate-900 dark:text-white'>No volunteer posts found</h2>
                        <p className='mt-3 text-sm text-slate-600 dark:text-slate-300'>Try a different title or check back soon for new opportunities.</p>
                    </div>
                ) : layout === 'grid' ? (
                    <div className='grid gap-6 lg:grid-cols-2 xl:grid-cols-3'>
                        {filteredPosts.map((post) => (
                            <article key={post._id} className='overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900'>
                                <img src={post.thumbnailImage} alt={post.postTitle} className='h-48 w-full object-cover' />
                                <div className='space-y-4 p-6'>
                                    <div className='flex items-center justify-between gap-3'>
                                        <span className='rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'>{post.category}</span>
                                        <span className='text-xs font-medium text-slate-500 dark:text-slate-400'>{new Date(post.deadline).toLocaleDateString()}</span>
                                    </div>
                                    <div>
                                        <h2 className='text-xl font-semibold text-slate-900 dark:text-white'>{post.postTitle}</h2>
                                        <p className='mt-2 line-clamp-3 text-sm leading-7 text-slate-600 dark:text-slate-300'>{post.description}</p>
                                    </div>
                                    <div className='flex items-center justify-between text-sm text-slate-500 dark:text-slate-400'>
                                        <span>📍 {post.location}</span>
                                        <span className={Number(post.volunteersNeeded) <= 0 ? 'text-rose-600 dark:text-rose-300' : ''}>👥 {post.volunteersNeeded} spots</span>
                                    </div>
                                    {Number(post.volunteersNeeded) <= 0 ? (
                                        <span className='inline-flex w-full items-center justify-center rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700 dark:bg-rose-900/20 dark:text-rose-200'>Full — no spots available</span>
                                    ) : (
                                        <Link to={`/volunteer/${post._id}`} className='inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-800'>View details</Link>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className='overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900'>
                        <table className='min-w-full divide-y divide-slate-200 dark:divide-slate-800'>
                            <thead className='bg-slate-50 dark:bg-slate-950/70'>
                                <tr>
                                    <th className='px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-200'>Title</th>
                                    <th className='px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-200'>Category</th>
                                    <th className='px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-200'>Deadline</th>
                                    <th className='px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-200'>Spots</th>
                                    <th className='px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-200'>Action</th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-slate-200 dark:divide-slate-800'>
                                {filteredPosts.map((post) => (
                                    <tr key={post._id}>
                                        <td className='px-4 py-4 text-sm font-medium text-slate-900 dark:text-white'>{post.postTitle}</td>
                                        <td className='px-4 py-4 text-sm text-slate-600 dark:text-slate-300'>{post.category}</td>
                                        <td className='px-4 py-4 text-sm text-slate-600 dark:text-slate-300'>{new Date(post.deadline).toLocaleDateString()}</td>
                                        <td className='px-4 py-4 text-sm text-slate-600 dark:text-slate-300'>{post.volunteersNeeded}</td>
                                        <td className='px-4 py-4 text-sm'>
                                            {Number(post.volunteersNeeded) <= 0 ? (
                                                <span className='font-semibold text-rose-600 dark:text-rose-400'>Full</span>
                                            ) : (
                                                <Link to={`/volunteer/${post._id}`} className='font-semibold text-emerald-600 transition hover:text-emerald-700'>View details</Link>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </section>
    );
};

export default NeedVolunteer;
