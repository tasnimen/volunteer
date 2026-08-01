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
        <div className='relative w-full overflow-hidden rounded-2xl border border-emerald-100 bg-[#edf8ef] shadow-[0_12px_30px_rgba(15,102,58,0.10)]'>
            <div
                className='h-[360px] w-full bg-center bg-cover sm:h-[410px] lg:h-[460px]'
                style={{
                    backgroundImage: `url("${image}")`,
                }}
            />
            <div className='absolute inset-0 bg-linear-to-r from-[#f8fcf7]/98 via-[#eef8ef]/78 to-emerald-950/10' />

            <div className='absolute inset-0 flex items-center'>
                <div className='w-full max-w-xl px-7 py-10 sm:px-10 lg:px-12'>
                    <div>
                        <h1 className='text-3xl font-extrabold leading-[1.16] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.7rem]'>
                            {heading}{' '}<span className='text-emerald-700'>{highlighted}</span>
                            <span className='block'>{title}</span>
                        </h1>
                        <p className='mt-4 max-w-sm text-sm leading-6 text-slate-700 sm:text-[0.95rem]'>
                            {description}
                        </p>
                        <div className='mt-5 flex flex-wrap gap-3'>
                            <Link
                                to={primaryLink}
                                className='inline-flex items-center justify-center rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-800'
                            >
                                {primaryText}
                            </Link>
                            <Link
                                to={secondaryLink}
                                className='inline-flex items-center justify-center rounded-md border border-emerald-700 bg-white/75 px-5 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-white'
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
