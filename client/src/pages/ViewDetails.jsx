
import { Link, useLoaderData, useNavigate } from 'react-router-dom'
import { useContext, useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { datePickerStyles } from '../styles/datePickerStyles'
import { AuthContext } from '../provider/AuthContext'
import useAxiosSecure from '../hooks/useAxiosSecure'
import toast from 'react-hot-toast'

const ViewDetails = () => {
    const Navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { user } = useContext(AuthContext);
    const volunteer = useLoaderData();
    const { _id, postTitle, description,
        category, deadline,
        location, createdAt, thumbnailImage,
        organizer: { name: organizerName, email: organizerEmail },
        volunteersNeeded
    } = volunteer;
    const axiosSecure = useAxiosSecure();

    const handleVolunteerSubmit = async (e) => {
        e.preventDefault();

        if (user?.email === organizerEmail) return toast.error("You cannot volunteer for your own post.");

        const form = e.target;
        const VolunteerId = _id;
        const name = form.name.value;
        const email = form.email.value;
        const phone = form.phone.value;
        const message = form.message.value;
        const status = "requested";
        const date = selectedDate ? selectedDate.toISOString() : null;
        const volunteerData = {
            VolunteerId,
            postTitle,
            category,
            location,
            deadline,
            name,
            email,
            phone,
            message,
            status,
            date,
            organizer: {
                email: organizerEmail,
                name: organizerName
            }
        };

        try {
            setIsSubmitting(true);
            await axiosSecure.post('/volunteer-request', volunteerData);
            toast.success('Volunteer Request submitted successfully!');
            Navigate('/');
        } catch (error) {
            console.error('Error submitting volunteer request:', error?.response || error);
            const message = error?.response?.data?.message || error?.response?.data?.error || error?.message || 'An error occurred while submitting your volunteer request. Please try again.';
            toast.error(message);
        } finally {
            setIsSubmitting(false);
        }
    }




    return (
        <div className='min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100'>
            <style>{datePickerStyles}</style>

            <main className='container mx-auto px-4 py-12'>
                <Link to='/need-volunteer' className='mb-4 inline-block text-sm text-emerald-600'>
                    &larr; Back to All Needs
                </Link>

                <div className='grid gap-8 md:grid-cols-3'>
                    {/* Left: Image + About */}
                    <section className='md:col-span-2 space-y-6'>
                        <div className='overflow-hidden rounded-2xl shadow'>
                            <img src={thumbnailImage} alt={postTitle} className='w-full h-80 object-cover' />
                        </div>

                        <div className='theme-surface rounded-2xl border p-6'>
                            <h3 className='text-lg font-semibold mb-3'>About This Opportunity</h3>
                            <p className='text-sm text-slate-600 mb-6 dark:text-slate-300'>{description}</p>

                            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                                <div className='flex items-start gap-3'>
                                    <span className='text-2xl'>📍</span>
                                    <div>
                                        <div className='text-sm font-medium'>Location</div>
                                        <div className='text-sm text-slate-500 dark:text-slate-400'>{location}</div>
                                    </div>
                                </div>

                                <div className='flex items-start gap-3'>
                                    <span className='text-2xl'>🏷️</span>
                                    <div>
                                        <div className='text-sm font-medium'>Category</div>
                                        <div className='text-sm text-emerald-600 font-medium'>{category}</div>
                                    </div>
                                </div>

                                <div className='flex items-start gap-3'>
                                    <span className='text-2xl'>📅</span>
                                    <div>
                                        <div className='text-sm font-medium'>Deadline</div>
                                        <div className='text-sm text-slate-500 dark:text-slate-400'>{deadline}</div>
                                    </div>
                                </div>

                                <div className='flex items-start gap-3'>
                                    <span className='text-2xl'>📢</span>
                                    <div>
                                        <div className='text-sm font-medium'>Posted On</div>
                                        <div className='text-sm text-slate-500 dark:text-slate-400'>{createdAt}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Right: Details Card + CTA */}
                    <aside className='space-y-4'>
                        <div className='theme-surface rounded-2xl border p-6'>
                            <span className='inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-700'>
                                {category}
                            </span>

                            <h1 className='mt-4 text-2xl font-bold'>{postTitle}</h1>
                            <div className='mt-2 flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400'>
                                <span>📍</span>
                                <span>{location}</span>
                            </div>

                            <div className='mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300'>
                                <div className='flex items-center justify-between'>
                                    <div className='flex items-center gap-2'>
                                        <span>📅</span>
                                        <span>Deadline</span>
                                    </div>
                                    <div className='font-medium'>{deadline}</div>
                                </div>

                                <div className='flex items-center justify-between'>
                                    <div className='flex items-center gap-2'>
                                        <span>👥</span>
                                        <span>Volunteers Needed</span>
                                    </div>
                                    <div className='font-medium'>{volunteersNeeded}</div>
                                </div>
                            </div>

                            <div className='mt-6 flex items-center gap-3 border-t border-slate-200 pt-4 dark:border-slate-700'>
                                <div className='h-10 w-10 flex-none overflow-hidden rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center dark:bg-emerald-500/15 dark:text-emerald-300'>
                                    {
                                        organizerName.charAt(0)}
                                </div>
                                <div>
                                    <div className='text-sm font-medium'>{
                                        organizerName
                                    }</div>
                                    <div className='text-xs text-slate-500 dark:text-slate-400'>{organizerEmail}</div>
                                </div>
                            </div>
                        </div>

                        <div className='theme-surface rounded-2xl border p-6'>
                            <h3 className='text-lg font-semibold mb-2'>Be a Volunteer</h3>
                            <p className='text-sm text-slate-600 mb-4 dark:text-slate-300'>Join this opportunity and make an impact today!</p>
                            {Number(volunteersNeeded) <= 0 && (
                                <p className='mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3 py-3 text-sm text-rose-700 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-200'>This opportunity has reached volunteer capacity and cannot accept new requests.</p>
                            )}
                            <button
                                onClick={() => setIsModalOpen(true)}
                                disabled={Number(volunteersNeeded) <= 0}
                                className='inline-block w-full rounded-lg bg-emerald-700 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-emerald-800 transition-colors duration-200 disabled:cursor-not-allowed disabled:bg-slate-400'
                            >
                                {Number(volunteersNeeded) <= 0 ? 'No spots available' : 'Be a Volunteer'}
                            </button>
                        </div>
                    </aside>
                </div>
            </main>

            {/* Modal Overlay */}
            {isModalOpen && (
                <div
                    className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-3 sm:p-4'
                    onClick={() => setIsModalOpen(false)}
                >
                    {/* Modal Box */}
                    <div
                        className='theme-surface w-full max-w-full rounded-2xl border shadow-2xl overflow-hidden transform transition-all sm:max-w-xl lg:max-w-2xl max-h-[calc(100vh-3rem)]'
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header with cute gradient */}
                        <div className='bg-gradient-to-br from-emerald-700 via-emerald-700 to-teal-700 relative overflow-hidden px-4 py-4 sm:px-6 sm:py-5'>
                            {/* Decorative blob */}
                            <div className='absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/10 blur-3xl'></div>
                            <div className='absolute -left-8 -bottom-8 h-20 w-20 rounded-full bg-white/10 blur-2xl'></div>

                            <div className='relative flex items-start justify-between gap-3'>
                                <div className='flex-1 min-w-0'>
                                    <div className='flex  items-center gap-2 mb-1'>
                                        <span className='text-lg'>✨</span>
                                        <h2 className='text-lg sm:text-xl font-bold text-white'>Volunteer With Us</h2>
                                    </div>
                                    <p className='text-xs sm:text-sm text-emerald-50 truncate'>{postTitle}</p>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className='text-white/80 hover:text-white transition-colors flex-shrink-0 hover:bg-white/10 rounded-lg p-1'
                                >
                                    <svg className='h-5 w-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2.5} d='M6 18L18 6M6 6l12 12' />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Form Content */}
                        <form className='space-y-3 px-4 py-4 sm:px-6 sm:py-6 overflow-y-auto max-h-[calc(100vh-16rem)]' onSubmit={handleVolunteerSubmit}>
                            {/* Name & Email - Two columns on desktop */}
                            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                                <div>
                                    <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Name</label>
                                    <input
                                        type='text'
                                        name='name'
                                        placeholder='Your name'
                                        className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                        defaultValue={user?.displayName || ''}
                                        readOnly
                                        required
                                    />
                                </div>
                                <div>
                                    <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Email</label>
                                    <input
                                        type='email'
                                        name='email'
                                        placeholder='your@email.com'
                                        className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                        defaultValue={user?.email || ''}
                                        readOnly
                                        required
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Phone</label>
                                <input
                                    type='tel'
                                    name='phone'
                                    placeholder='Your phone number'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    defaultValue={user?.phone || ''}
                                    required
                                />
                            </div>
                            {/* post title */}
                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Thumbnail Image</label>
                                <input
                                    type='text'
                                    name='thumbnailImage'
                                    placeholder='Thumbnail URL'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    defaultValue={thumbnailImage}
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Post Title</label>
                                <input
                                    type='text'
                                    name='postTitle'
                                    placeholder='Post Title'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    defaultValue={postTitle}
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Description</label>
                                <textarea
                                    name='description'
                                    placeholder='Description'
                                    rows='3'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 resize-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    defaultValue={description}
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Category</label>
                                <input
                                    type='text'
                                    name='category'
                                    placeholder='Category'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    defaultValue={category}
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Location</label>
                                <input
                                    type='text'
                                    name='location'
                                    placeholder='Location'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    defaultValue={location}
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>No. of volunteers needed</label>
                                <input
                                    type='text'
                                    name='volunteersNeeded'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    defaultValue={volunteersNeeded}
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Deadline</label>
                                <input
                                    type='text'
                                    name='deadline'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    defaultValue={deadline}
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Organizer Name</label>
                                <input
                                    type='text'
                                    name='organizerName'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    defaultValue={organizerName}
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Organizer Email</label>
                                <input
                                    type='text'
                                    name='organizerEmail'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    defaultValue={organizerEmail}
                                    readOnly
                                />
                            </div>

                            <div className='w-full'>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Available From</label>
                                <div className='w-full'>
                                    <DatePicker
                                        selected={selectedDate}
                                        onChange={(date) => setSelectedDate(date)}
                                        minDate={deadline ? new Date(deadline) : undefined}
                                        placeholderText='Pick a date'
                                        className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                        dateFormat='MMM dd, yyyy'
                                        popperClassName='!w-auto !max-w-xs'
                                    />
                                </div>
                            </div>

                            {/* Message */}
                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Tell us more</label>
                                <textarea
                                    name='message'
                                    placeholder='Why are you interested?'
                                    rows='3'
                                    className='w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200/70 transition-all hover:border-slate-300 resize-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-emerald-500/20'
                                    required
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-bold text-slate-800 mb-1.5 uppercase tracking-wide dark:text-slate-200'>Status</label>
                                <input
                                    type='text'
                                    value='requested'
                                    readOnly
                                    className='w-full rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                />
                            </div>

                            {/* Quick info */}
                            <div className='rounded-xl bg-emerald-50 p-3 border border-emerald-200/50 dark:bg-emerald-500/10 dark:border-emerald-500/20'>
                                <p className='text-xs text-emerald-900 leading-relaxed dark:text-emerald-200'>
                                    💬 <span className='font-semibold'>We'll contact you soon!</span> Check your email for updates.
                                </p>
                            </div>

                            {Number(volunteersNeeded) <= 0 && (
                                <div className='rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-200'>
                                    This opportunity has reached its volunteer capacity and cannot accept new requests right now.
                                </div>
                            )}

                            {/* Buttons */}
                            <div className='flex gap-2.5 pt-1'>
                                <button
                                    type='button'
                                    onClick={() => setIsModalOpen(false)}
                                    className='flex-1 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 transition-colors duration-150 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                                >
                                    Cancel
                                </button>
                                <button
                                    type='submit'
                                    disabled={isSubmitting || Number(volunteersNeeded) <= 0}
                                    className='flex-1 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-800 transition-all duration-150 shadow-md hover:shadow-lg disabled:cursor-not-allowed disabled:bg-slate-400'
                                >
                                    {Number(volunteersNeeded) <= 0 ? 'No spots available' : isSubmitting ? 'Submitting...' : 'Apply Now'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ViewDetails
