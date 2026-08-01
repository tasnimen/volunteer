import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthContext";
import useAxiosSecure from '../hooks/useAxiosSecure';
import toast from 'react-hot-toast';
import ConfirmDialog from '../components/ConfirmDialog';

const MyRequest = () => {
    const { user } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [requestToCancel, setRequestToCancel] = useState(null);

    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        const fetchData = async () => {
            if (!user?.email) return;
            try {
                const response = await axiosSecure.get(`/my-volunteer-requests/${user?.email}`);
                setTasks(response.data);
            } catch (error) {
                console.error('Failed to fetch my requests:', error);
            }
        };
        fetchData();
    }, [user, axiosSecure]);

    const handleCancel = async () => {
        if (!requestToCancel) return;
        try {
            await axiosSecure.delete(`/cancel-request/${requestToCancel}`);
            toast.success('Request cancelled successfully.');
            setTasks((prev) => prev.filter((task) => task._id !== requestToCancel));
        } catch (error) {
            console.error('Cancel request failed:', error);
            toast.error('Unable to cancel the request.');
        } finally {
            setRequestToCancel(null);
        }
    };

    return (
        <section className='container px-4 mx-auto pt-12 bg-slate-50 dark:bg-slate-950'>
            <div className='flex flex-col gap-3 md:flex-row md:items-center md:justify-between'>
                <div className='flex items-center gap-x-3'>
                    <h2 className='text-lg font-medium text-slate-900 dark:text-slate-100'>My Requests</h2>
                    <span className='px-3 py-1 text-xs text-blue-600 bg-blue-100 rounded-full dark:bg-slate-800 dark:text-blue-200'>
                        {tasks.length} Requests
                    </span>
                </div>
            </div>

            {tasks.length === 0 ? (
                <div className='rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900'>
                    <h2 className='text-xl font-semibold text-slate-900 dark:text-white'>No volunteer requests yet</h2>
                    <p className='mt-3 text-sm text-slate-600 dark:text-slate-300'>You have not applied to any volunteer opportunities yet. Browse posts and submit a request to get started.</p>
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
                                                className='px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-slate-500 dark:text-slate-300'
                                            >
                                                Category
                                            </th>

                                            <th
                                                scope='col'
                                                className='px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-slate-500 dark:text-slate-300'
                                            >
                                                Status
                                            </th>

                                            <th className='px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-slate-500 dark:text-slate-300'>
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className='bg-white dark:bg-slate-950 divide-y divide-gray-200 dark:divide-slate-800'>
                                        {
                                            tasks.map(task =>
                                                <tr key={task._id}>
                                                    <td className='px-4 py-4 text-sm text-slate-500 dark:text-slate-300 whitespace-nowrap'>
                                                        {task.postTitle || 'Volunteer request'}
                                                    </td>

                                                    <td className='px-4 py-4 text-sm text-slate-500 dark:text-slate-300 whitespace-nowrap'>
                                                        {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'N/A'}
                                                    </td>

                                                    <td className='px-4 py-4 text-sm text-slate-500 dark:text-slate-300 whitespace-nowrap'>
                                                        {task.category || 'General'}
                                                    </td>
                                                    <td className='px-4 py-4 text-sm whitespace-nowrap'>
                                                        <div className='flex items-center gap-x-2'>
                                                            <p
                                                                className='px-3 py-1 rounded-full text-blue-500 bg-blue-100/60 text-xs'
                                                            >
                                                                {task.status?.toLowerCase() === 'pending' ? 'requested' : task.status || 'requested'}
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className='px-4 py-4 text-sm whitespace-nowrap'>
                                                        <button
                                                            onClick={() => setRequestToCancel(task._id)}
                                                            className='text-slate-500 transition-colors duration-200 hover:text-red-500 focus:outline-none'
                                                        >
                                                            Cancel
                                                        </button>
                                                    </td>
                                                </tr>
                                            )
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <ConfirmDialog
                open={Boolean(requestToCancel)}
                title='Cancel this volunteer request?'
                message='Your request will be removed and the available volunteer spot will be restored.'
                confirmLabel='Cancel request'
                onCancel={() => setRequestToCancel(null)}
                onConfirm={handleCancel}
            />
        </section>
    );
};

export default MyRequest;
