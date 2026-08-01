import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthContext";
import useAxiosSecure from '../hooks/useAxiosSecure';
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import ConfirmDialog from '../components/ConfirmDialog';

const MyPostedTask = () => {
    const { user } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [taskToDelete, setTaskToDelete] = useState(null);

    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        const fetchData = async () => {
            if (!user?.email) return;
            const data = await axiosSecure.get(`/my-posted-tasks/${user?.email}`);
            setTasks(data.data);
        };
        fetchData();
    }, [user, axiosSecure]);


    const handleDelete = async () => {
        if (!taskToDelete) return;
        try {
            await axiosSecure.delete(`/delete-task/${taskToDelete}`);
            const data = await axiosSecure.get(`/my-posted-tasks/${user?.email}`);
            setTasks(data.data);
            toast.success("Task deleted successfully!");
        } catch (error) {
            console.error(error);
            toast.error("Failed to delete task.");
        } finally {
            setTaskToDelete(null);
        }
    };

    return (
        <section className='container px-4 mx-auto pt-12 bg-slate-50 dark:bg-slate-950'>
            <div className='flex flex-col gap-3 md:flex-row md:items-center md:justify-between'>
                <div className='flex items-center gap-x-3'>
                    <h2 className='text-lg font-medium text-slate-900 dark:text-slate-100'>My Posted Tasks</h2>
                    <span className='px-3 py-1 text-xs text-blue-600 bg-blue-100 rounded-full dark:bg-slate-800 dark:text-blue-200'>Tasks</span>
                </div>
            </div>

            {tasks.length === 0 ? (
                <div className='rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900'>
                    <h2 className='text-xl font-semibold text-slate-900 dark:text-white'>No posted tasks yet</h2>
                    <p className='mt-3 text-sm text-slate-600 dark:text-slate-300'>You have not created any volunteer posts. Add a task so volunteers can find your opportunity.</p>
                </div>
            ) : (
                <div className='flex flex-col mt-6'>
                    <div className='-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8'>
                        <div className='inline-block min-w-full py-2 align-middle md:px-6 lg:px-8'>
                            <div className='overflow-hidden border border-gray-200 dark:border-slate-800 md:rounded-lg'>
                                <table className='min-w-full divide-y divide-gray-200 dark:divide-slate-800'>
                                    <thead className='bg-gray-50 dark:bg-slate-950'>
                                        <tr>
                                            <th
                                                scope='col'
                                                className='py-3.5 px-4 text-sm font-normal text-left rtl:text-right text-slate-500 dark:text-slate-300'
                                            >
                                                <div className='flex items-center gap-x-3'>
                                                    <span>Title</span>
                                                </div>
                                            </th>

                                            <th
                                                scope='col'
                                                className='px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-slate-500'
                                            >
                                                <span>Deadline</span>
                                            </th>

                                            <th
                                                scope='col'
                                                className='px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-slate-500'
                                            >
                                                Spots
                                            </th>

                                            <th
                                                scope='col'
                                                className='px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-slate-500'
                                            >
                                                Category
                                            </th>
                                            <th
                                                scope='col'
                                                className='px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-slate-500'
                                            >
                                                Description
                                            </th>

                                            <th className='px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-slate-500'>
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className='bg-white dark:bg-slate-950 divide-y divide-gray-200 dark:divide-slate-800'>
                                        {
                                            tasks.map((task) => (
                                                <tr key={task._id} className='hover:bg-slate-50 dark:hover:bg-slate-900'>
                                                    <td className='px-4 py-4 text-sm text-slate-500 dark:text-slate-300 whitespace-normal max-w-[220px] break-words'>
                                                        {task.postTitle}
                                                    </td>

                                                    <td className='px-4 py-4 text-sm text-slate-500 whitespace-nowrap'>
                                                        {new Date(task.deadline).toLocaleDateString()}
                                                    </td>

                                                    <td className='px-4 py-4 text-sm text-slate-500 whitespace-nowrap'>
                                                        {task.volunteersNeeded}
                                                    </td>
                                                    <td className='px-4 py-4 text-sm whitespace-nowrap'>
                                                        <div className='inline-flex items-center gap-x-2'>
                                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${task.category === 'Web Development' ? 'bg-red-100 text-red-600' : task.category === 'Graphics Design' ? 'bg-emerald-100 text-emerald-700' : 'bg-purple-100 text-purple-700'} dark:bg-slate-800 dark:text-slate-100`}>
                                                                {task.category}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td
                                                        title={task.description}
                                                        className='px-4 py-4 text-sm text-slate-500 whitespace-normal max-w-[260px] break-words'
                                                    >
                                                        {task.description?.length > 60 ? `${task.description.substring(0, 60)}...` : task.description}
                                                    </td>
                                                    <td className='px-4 py-4 text-sm'>
                                                        <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
                                                            <Link
                                                                to={`/update-task/${task._id}`}
                                                                className='inline-flex min-w-[80px] items-center justify-center rounded-full border border-emerald-600 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-500 dark:bg-emerald-700/10 dark:text-emerald-200'
                                                            >
                                                                Edit
                                                            </Link>
                                                            <button
                                                                onClick={() => setTaskToDelete(task._id)}
                                                                type='button'
                                                                className='inline-flex min-w-[80px] items-center justify-center rounded-full border border-red-500 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100 dark:border-rose-500 dark:bg-rose-500/10 dark:text-rose-200'
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <ConfirmDialog
                open={Boolean(taskToDelete)}
                title='Delete this volunteer post?'
                message='This permanently removes the post and cannot be undone.'
                confirmLabel='Delete post'
                onCancel={() => setTaskToDelete(null)}
                onConfirm={handleDelete}
            />
        </section>
    )
};

export default MyPostedTask;
