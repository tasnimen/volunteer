
const events = [
    {
        title: "River Clean-up Drive",
        date: "2026-06-12",
        location: "Barisal, Bangladesh",
        excerpt: "Join local volunteers to remove plastic and restore the riverside habitat.",
        image:
            "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1200&q=80&auto=format&fit=crop",
    },
    {
        title: "Community Health Camp",
        date: "2026-06-20",
        location: "Dhaka, Bangladesh",
        excerpt: "Free medical checkups and health education for underserved neighborhoods.",
        image:
            "https://images.unsplash.com/photo-1556761175-129418cb2dfe?w=1200&q=80&auto=format&fit=crop",
    },
    {
        title: "Tree Planting Marathon",
        date: "2026-07-02",
        location: "Sylhet, Bangladesh",
        excerpt: "Mass tree-planting event to expand urban green cover.",
        image:
            "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1200&q=80&auto=format&fit=crop",
    },
];

const UpcomingEvents = () => {
    return (
        <section className="py-12 bg-slate-50 dark:bg-slate-950/40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className=" mb-6">
                    <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Upcoming Events</h2>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {events.map((e, idx) => {
                        const d = new Date(e.date);
                        const day = d.getDate();
                        const month = d.toLocaleString("en-US", { month: "short" });

                        return (
                            <div key={idx} className="theme-surface rounded-xl border overflow-hidden flex flex-col md:flex-row">
                                <div className="md:w-40 h-36 md:h-auto overflow-hidden">
                                    <img src={e.image} alt={e.title} className="w-full h-full object-cover" />
                                </div>

                                <div className="p-4 flex-1">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-medium text-slate-800 dark:text-slate-100">{e.title}</h3>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{e.location}</p>
                                        </div>

                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-emerald-700">{day}</div>
                                            <div className="text-xs text-slate-500 dark:text-slate-400">{month}</div>
                                        </div>
                                    </div>

                                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{e.excerpt}</p>

                                    <div className="mt-4 flex items-center gap-3">
                                        <button className="px-3 py-1 text-sm rounded-md bg-emerald-700 text-white hover:bg-emerald-800">Learn more</button>
                                        <button className="px-3 py-1 text-sm rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">Register</button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default UpcomingEvents;
