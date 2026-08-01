import { useContext, useEffect, useState } from 'react';
import useAxiosSecure from '../hooks/useAxiosSecure';
import { AuthContext } from '../provider/AuthContext';
import toast from 'react-hot-toast';

const VolunteerRequest = () => {
    const { user } = useContext(AuthContext);
    const [requests, setRequests] = useState([]);

    const axiosSecure = useAxiosSecure();
    const [processingRequestId, setProcessingRequestId] = useState(null);

    useEffect(() => {
        const fetchRequests = async () => {
            const { data } = await axiosSecure.get(`/for-volunteer-requests/${user?.email}`);
            setRequests(data);
        };

        if (user?.email) {
            fetchRequests();
        }
    }, [user?.email, axiosSecure]);

    const updateRequestStatus = async (id, status) => {
        setProcessingRequestId(id);
        try {
            await axiosSecure.patch(`/update-request/${id}`, { status });
            setRequests((prev) => prev.map((request) => request._id === id ? { ...request, status } : request));
            toast.success(`Request ${status} successfully.`);
        } catch (error) {
            console.error('Request status update failed:', error);
            toast.error('Unable to update request status.');
        } finally {
            setProcessingRequestId(null);
        }
    };

    return (
        <section className='container mx-auto px-4 pt-12'>
            <div className='flex flex-col gap-3 md:flex-row md:items-center md:justify-between'>
                <div className='flex items-center gap-x-3'>
                    <h2 className='text-lg font-medium text-slate-900 dark:text-slate-100'>Volunteer Requests</h2>
                    <span className='rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-600 dark:bg-blue-900/30 dark:text-blue-200'> {requests.length} Requests</span>
                </div>
            </div>

            <div className='mt-6 flex flex-col'>
                <div className='-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8'>
                    <div className='inline-block min-w-full py-2 align-middle md:px-6 lg:px-8'>
                        <div className='overflow-hidden border border-gray-200 dark:border-slate-800 md:rounded-lg'>
                            <table className='min-w-full divide-y divide-gray-200 dark:divide-gray-800'>
                                <thead className='bg-gray-50 dark:bg-slate-950'>
                                    <tr>
                                        <th className='px-4 py-3.5 text-left text-sm font-normal text-slate-500 dark:text-slate-300'>Title</th>
                                        <th className='px-4 py-3.5 text-left text-sm font-normal text-slate-500 dark:text-slate-300'>Email</th>
                                        <th className='px-4 py-3.5 text-left text-sm font-normal text-slate-500 dark:text-slate-300'>Phone</th>
                                        <th className='px-4 py-3.5 text-left text-sm font-normal text-slate-500 dark:text-slate-300'>Status</th>
                                        <th className='px-4 py-3.5 text-left text-sm font-normal text-slate-500 dark:text-slate-300'>Action</th>
                                    </tr>
                                </thead>
                                <tbody className='divide-y divide-gray-200 bg-white dark:divide-gray-800 dark:bg-slate-950'>
                                    {requests.map((request) => {
                                        const currentStatus = request.status?.toLowerCase() === 'pending' ? 'requested' : request.status || 'requested';
                                        const isRequested = currentStatus === 'requested';
                                        const badgeClasses = currentStatus === 'accepted'
                                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-700/10 dark:text-emerald-200'
                                            : currentStatus === 'rejected'
                                                ? 'bg-rose-100 text-rose-700 dark:bg-rose-700/10 dark:text-rose-200'
                                                : 'bg-blue-100 text-blue-700 dark:bg-blue-700/10 dark:text-blue-200';

                                        return (
                                            <tr key={request._id} className='hover:bg-slate-50 dark:hover:bg-slate-900'>
                                                <td className='px-4 py-4 text-sm text-slate-600 dark:text-slate-300'>{request.postTitle || 'Volunteer request'}</td>
                                                <td className='px-4 py-4 text-sm text-slate-600 dark:text-slate-300'>{request.email}</td>
                                                <td className='px-4 py-4 text-sm text-slate-600 dark:text-slate-300'>{request.phone}</td>
                                                <td className='px-4 py-4 text-sm'>
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClasses}`}>
                                                        {currentStatus}
                                                    </span>
                                                </td>
                                                <td className='px-4 py-4 text-sm'>
                                                    {isRequested ? (
                                                        <div className='flex flex-wrap gap-2'>
                                                            <button
                                                                onClick={() => updateRequestStatus(request._id, 'accepted')}
                                                                disabled={processingRequestId === request._id}
                                                                className='inline-flex items-center justify-center rounded-full bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-emerald-400'
                                                            >
                                                                Accept
                                                            </button>
                                                            <button
                                                                onClick={() => updateRequestStatus(request._id, 'rejected')}
                                                                disabled={processingRequestId === request._id}
                                                                className='inline-flex items-center justify-center rounded-full bg-rose-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-800 disabled:cursor-not-allowed disabled:bg-rose-400'
                                                            >
                                                                Reject
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <span className='text-sm text-slate-500 dark:text-slate-400'>{currentStatus === 'accepted' ? 'No actions' : 'No actions'}</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VolunteerRequest;