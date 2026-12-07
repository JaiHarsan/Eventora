
function Audience() {
    const stats = [
        { title: "Total Attendees", value: "248", color: "text-blue-600", bg: "bg-blue-50" },
        { title: "Registered Today", value: "32", color: "text-violet-600", bg: "bg-violet-50" },
        { title: "Active Events", value: "08", color: "text-amber-600", bg: "bg-amber-50" }
    ];

    return (
        <div className="space-y-7">
            <section className="rounded-2xl bg-gradient-to-r from-slate-950 to-violet-950 p-8 text-white">
                <p className="text-sm font-semibold uppercase tracking-widest text-violet-300">
                    Community insights
                </p>
                <h1 className="mt-3 text-3xl font-bold">Your Audience</h1>
                <p className="mt-2 text-sm text-slate-300">
                    Understand your attendees and monitor event participation.
                </p>
            </section>

            <section className="grid gap-5 sm:grid-cols-3">
                {stats.map((item) => (
                    <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className={`mb-4 inline-flex rounded-lg p-3 ${item.bg}`}>
                            <span className={`text-xl font-bold ${item.color}`}>◆</span>
                        </div>
                        <p className="text-sm text-slate-500">{item.title}</p>
                        <h2 className="mt-2 text-3xl font-bold text-slate-900">{item.value}</h2>
                    </div>
                ))}
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">Audience Overview</h2>
                <p className="mt-2 text-sm text-slate-500">
                    Attendee information and event registration insights will appear here.
                </p>

                <div className="mt-6 rounded-lg bg-slate-50 p-8 text-center">
                    <div className="text-4xl">👥</div>
                    <p className="mt-3 font-semibold text-slate-700">
                        Your audience insights are coming soon
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                        Connect your registration data to view real attendee statistics.
                    </p>
                </div>
            </section>
        </div>
    );
}

export default Audience;
