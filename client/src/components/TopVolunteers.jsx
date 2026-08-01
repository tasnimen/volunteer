
const volunteers = [
    {
        name: "Aisha Rahman",
        role: "Community Lead",
        avatar:
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=60&auto=format&fit=crop",
        contributions: 124,
        rating: 4.9,
    },
    {
        name: "Carlos Mendes",
        role: "Field Coordinator",
        avatar:
            "https://images.unsplash.com/photo-1545996124-0c6b3bfe32d6?w=800&q=60&auto=format&fit=crop",
        contributions: 98,
        rating: 4.8,
    },
    {
        name: "Priya Sharma",
        role: "Volunteer Trainer",
        avatar:
            "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=800&q=60&auto=format&fit=crop",
        contributions: 211,
        rating: 5.0,
    },
    {
        name: "Michael Osei",
        role: "Event Organizer",
        avatar:
            "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=800&q=60&auto=format&fit=crop",
        contributions: 87,
        rating: 4.7,
    },
];

const TopVolunteers = () => {
    return (
        <section className="py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Top Volunteers</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Recognizing top contributors worldwide</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {volunteers.map((v, i) => (
                        <div
                            key={i}
                            className="theme-surface rounded-xl border p-4 flex flex-col items-center text-center hover:shadow-md transition-transform transform hover:-translate-y-1"
                        >
                            <img
                                src={v.avatar}
                                alt={v.name}
                                className="w-20 h-20 rounded-full object-cover ring-2 ring-emerald-50"
                            />

                            <h3 className="mt-3 font-medium text-slate-800 dark:text-slate-100">{v.name}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{v.role}</p>

                            <div className="mt-3 flex items-center gap-3">
                                <div className="text-center">
                                    <div className="text-lg font-semibold text-slate-800 dark:text-slate-100">{v.contributions}</div>
                                    <div className="text-xs text-slate-500 dark:text-slate-400">Contributions</div>
                                </div>

                                <div className="text-center">
                                    <div className="text-lg font-semibold text-slate-800 dark:text-slate-100">{v.rating} ★</div>
                                    <div className="text-xs text-slate-500 dark:text-slate-400">Rating</div>
                                </div>
                            </div>

                            <button className="mt-4 px-4 py-2 bg-emerald-700 text-white rounded-full text-sm hover:bg-emerald-800">Follow</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TopVolunteers;
