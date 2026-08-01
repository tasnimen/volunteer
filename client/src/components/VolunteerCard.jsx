import { Link } from "react-router-dom";

const VolunteerCard = ({ volunteer }) => {


    const { postTitle: title, category, deadline, thumbnailImage: thumbnail,
        location, _id
    } = volunteer;
    const badgeMap = {
        Education: "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200",
        Healthcare: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200",
        "Animal Welfare": "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-200",
        Environment: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200",
        default: "bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
    };

    const badgeClass = badgeMap[category] || badgeMap.default;

    const formattedDate = deadline
        ? new Date(deadline).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
        })
        : "";

    return (
        <article className="theme-surface flex h-full w-full flex-col overflow-hidden rounded-xl border transform transition hover:-translate-y-1 hover:shadow-xl">
            <div className="h-44 bg-gray-100 overflow-hidden dark:bg-slate-800">
                <img
                    src={thumbnail}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${badgeClass}`}>
                        {category}
                    </span>
                </div>

                <h3 className="mt-3 font-semibold text-lg text-slate-800 line-clamp-2 dark:text-slate-100">{title}</h3>

                <div className="mt-3 text-sm text-slate-600 space-y-2 dark:text-slate-300">
                    <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 11.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.5 21a9.003 9.003 0 00-15 0"></path></svg>
                        <span>{location}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3M16 7V3M3 11h18M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        <span>Deadline: {formattedDate}</span>
                    </div>
                </div>

                <div className="mt-auto pt-5">
                <Link


                    to={`/volunteer/${_id}`}

                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-200 px-2 py-2 text-sm text-emerald-700 hover:bg-emerald-50 dark:border-emerald-500/30 dark:text-emerald-300 dark:hover:bg-emerald-500/10"
                >
                    View Details
                </Link>
                </div>
            </div>
        </article>
    );
};

export default VolunteerCard;
