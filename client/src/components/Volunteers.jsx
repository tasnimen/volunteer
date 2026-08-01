

import VolunteerCard from "./VolunteerCard";
import { Link, useLoaderData } from "react-router-dom";



const Volunteers = () => {
    const data = useLoaderData();
    console.log(data);

    const displayedPosts = data.slice(0, 6);




    return (
        <section className="py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Need Volunteers</h2>
                    <Link to='/need-volunteer' className="mt-2 flex items-center justify-center rounded-lg border border-emerald-500 text-emerald-700 p-4 text-sm hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-500/10">See All</Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {displayedPosts.map((s, idx) => (
                        <div key={idx} className="max-w-sm">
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
            </div>
        </section>
    );
};

export default Volunteers;
