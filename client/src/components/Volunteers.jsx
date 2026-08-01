

import VolunteerCard from "./VolunteerCard";
import { Link, useLoaderData } from "react-router-dom";



const Volunteers = () => {
    const data = useLoaderData();
    const displayedPosts = data.slice(0, 6);




    return (
        <section className="py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-6">
                    <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Need Volunteers</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {displayedPosts.map((s, idx) => (
                        <div key={idx} className="h-full max-w-sm">
                            <VolunteerCard
                                volunteer={s}
                            />
                        </div>
                    ))}
                    {displayedPosts.length === 0 && (
                        <div className="col-span-full text-center text-slate-500 dark:text-slate-400">
                            No volunteer posts available yet.
                        </div>
                    )}
                </div>
                <div className="mt-8 flex justify-center">
                    <Link to='/need-volunteer' className="inline-flex items-center justify-center rounded-lg border border-emerald-500 px-5 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-500/10">See All</Link>
                </div>
            </div>
        </section>
    );
};

export default Volunteers;
