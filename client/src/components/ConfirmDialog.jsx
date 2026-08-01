const ConfirmDialog = ({ open, title, message, confirmLabel, onCancel, onConfirm }) => {
    if (!open) return null;

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm' role='dialog' aria-modal='true' aria-labelledby='confirm-dialog-title'>
            <div className='w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900'>
                <h2 id='confirm-dialog-title' className='text-xl font-semibold text-slate-900 dark:text-white'>{title}</h2>
                <p className='mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300'>{message}</p>
                <div className='mt-6 flex justify-end gap-3'>
                    <button type='button' onClick={onCancel} className='rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800'>
                        Keep it
                    </button>
                    <button type='button' onClick={onConfirm} className='rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700'>
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;
