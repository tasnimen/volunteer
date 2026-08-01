import { Link } from "react-router-dom"

const Slide = ({
    image,
    heading,
    highlighted,
    title,
    description,
    primaryText = 'Explore Needs',
    primaryLink = '/add-job',
    secondaryText = 'Learn More',
    secondaryLink = '/about',
}) => {
    return (
        <div className='relative w-full overflow-hidden rounded-4xl min-h-105 md:min-h-130 bg-slate-950'>
            <div
                className='h-105 w-full bg-center bg-cover sm:h-115 md:h-130'
                style={{
                    backgroundImage: `url("${image}")`,
                }}
            />
            <div className='absolute inset-0 bg-linear-to-r from-white/90 via-white/20  to-slate-950/40' />

            <div className='absolute inset-0 flex items-center'>
                <div className='w-full max-w-2xl px-5 py-8 sm:px-8 sm:py-10 md:px-12 lg:px-16'>
                    {/* Content with subtle shadow backdrop */}
                    <div className='rounded-2xl bg-white/15 dark:bg-slate-950/65 backdrop-blur-sm p-6 sm:p-8 shadow-2xl shadow-black/30'>
                        <p className='text-xs font-bold uppercase tracking-[0.35em] text-emerald-700 sm:text-sm'>
                            {heading}
                        </p>
                        <h1 className='mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl lg:text-6xl'>
                            <span className='block text-emerald-700'>{highlighted}.</span>
                            <span className='block text-slate-800 dark:text-slate-200'>{title}</span>
                        </h1>
                        <p className='mt-4 max-w-xl text-sm leading-7 text-slate-700 dark:text-slate-300 sm:text-base sm:leading-8'>
                            {description}
                        </p>
                        <div className='mt-6 flex flex-col gap-3 sm:flex-row sm:items-center'>
                            <Link
                                to={primaryLink}
                                className='inline-flex w-full items-center justify-center rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-700/40 transition hover:bg-emerald-800 hover:shadow-xl sm:w-auto'
                            >
                                {primaryText}
                            </Link>
                            <Link
                                to={secondaryLink}
                                className='inline-flex w-full items-center justify-center rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-white/30 dark:bg-slate-950/70 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition hover:bg-white/50 dark:hover:bg-slate-800 sm:w-auto'
                            >
                                {secondaryText}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Slide
