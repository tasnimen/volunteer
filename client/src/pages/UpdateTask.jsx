import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useLoaderData, useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthContext";
import useAxiosSecure from '../hooks/useAxiosSecure';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const UpdateTask = () => {
    const fieldClass =
        'h-11 w-full rounded-md border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-emerald-500/20';
    const mutedFieldClass =
        'h-11 w-full rounded-md border border-slate-100 bg-slate-100 px-4 text-sm font-medium text-slate-700 outline-none placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
    const labelClass = 'mb-2 block text-xs font-bold text-slate-800 dark:text-slate-200';
    const navigate = useNavigate();
    const task = useLoaderData();
    const { user } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();
    const {
        postTitle, category, deadline,
        thumbnailImage, description, volunteersNeeded,
        location,
    } = task;
    const [selectedDate, setSelectedDate] = useState(() => deadline ? new Date(deadline) : null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const thumbnailImage = form.thumbnailImage.value;
        const postTitle = form.postTitle.value;
        const description = form.description.value;
        const category = form.category.value;
        const deadlineValue = selectedDate ? selectedDate.toISOString().split('T')[0] : deadline;
        const location = form.location.value;
        const volunteersNeeded = Number(form.volunteersNeeded.value) || 0;
        const volunteerPost = {
            thumbnailImage,
            postTitle,
            description,
            category,
            deadline: deadlineValue,
            location,
            volunteersNeeded,
            organizer: {


                email: user?.email,


                name: user?.displayName || 'Anonymous',
                photoUrl: user?.photoURL || 'N/A'
            },
        };
        try {
            await axiosSecure.put(`/update-task/${task._id}`, volunteerPost);
            toast.success("Post updated successfully!");
            navigate('/my-posted-tasks');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to update the post. Please try again.');
        }


    }
    return (
        <div className='min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white'>
            <div className='mx-auto min-h-screen w-full max-w-5xl px-4 py-5 sm:px-8 lg:px-12'>
                <div className='mb-8'>
                    <a
                        href='/'
                        className='mb-6 inline-flex items-center gap-2 text-xs font-bold text-emerald-700 transition hover:text-emerald-800 dark:text-emerald-400'
                    >
                        <svg className='h-3.5 w-3.5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2.4} d='M15 19l-7-7 7-7' />
                        </svg>
                        Back to Home
                    </a>
                    <h1 className='text-xl font-black text-slate-950 dark:text-white'>Update Volunteer Post</h1>
                </div>

                <main>
                    <form onSubmit={handleSubmit} className='max-w-4xl'>
                        <div className='space-y-5'>
                            <div>
                                <label className={labelClass}>Thumbnail Image URL</label>
                                <input
                                    type='url'
                                    name='thumbnailImage'
                                    placeholder='Enter image URL'
                                    className={fieldClass}
                                    defaultValue={thumbnailImage}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Post Title</label>
                                <input
                                    type='text'
                                    name='postTitle'
                                    placeholder='Enter post title'
                                    className={fieldClass}
                                    defaultValue={
                                        postTitle}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Description</label>
                                <textarea
                                    name='description'
                                    placeholder='Write a detailed description...'
                                    rows={4}
                                    className={`${fieldClass} h-24 resize-none py-3`}
                                    defaultValue={description}
                                    required
                                />
                            </div>

                            <div className='grid gap-6 md:grid-cols-2'>
                                <div>
                                    <label className={labelClass}>Category</label>
                                    <select name='category' className={fieldClass} defaultValue={category} required>
                                        <option value=''>Select category</option>
                                        <option value='Education'>Education</option>
                                        <option value='Healthcare'>Healthcare</option>
                                        <option value='Environment'>Environment</option>
                                        <option value='Community'>Community Service</option>
                                        <option value='Social'>Social Development</option>
                                        <option value='Disaster'>Disaster Relief</option>
                                    </select>
                                </div>

                                <div>
                                    <label className={labelClass}>Deadline</label>
                                    <DatePicker
                                        selected={selectedDate}
                                        onChange={(date) => setSelectedDate(date)}
                                        placeholderText='Select deadline'
                                        className={fieldClass}
                                        dateFormat='yyyy-MM-dd'
                                        minDate={new Date()}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className={labelClass}>Location</label>
                                    <input
                                        type='text'
                                        name='location'
                                        placeholder='Enter location'
                                        className={fieldClass}
                                        defaultValue={location}
                                        required
                                    />
                                </div>



                                <div>
                                    <label className={labelClass}>No. of Volunteers Needed</label>
                                    <input
                                        type='number'
                                        name='volunteersNeeded'
                                        placeholder='Enter number'
                                        min='1'
                                        className={fieldClass}
                                        defaultValue={volunteersNeeded}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>Organizer Name</label>
                                    <input
                                        type='text'
                                        name='organizerName'
                                        className={mutedFieldClass}
                                        defaultValue={user?.displayName || 'Anonymous'}
                                        readOnly
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>Organizer Email</label>
                                    <input
                                        type='email'
                                        name='organizerEmail'
                                        placeholder='sadia@example.com'
                                        className={mutedFieldClass}
                                        defaultValue={user?.email || ''}
                                        readOnly
                                    />
                                </div>
                            </div>
                        </div>

                        <div className='mt-8 flex justify-end'>
                            <button
                                type='submit'
                                className='inline-flex h-11 items-center rounded-md bg-emerald-700 px-7 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800'
                            >
                                Update Post
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
};

export default UpdateTask;
