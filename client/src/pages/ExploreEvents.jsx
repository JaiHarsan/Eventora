
import { useState } from "react";
import { Link } from "react-router-dom";

const events = [
    {
        id: 1,
        title: "React & Vite Frontend Summit 2026",
        category: "Technology",
        date: "Dec 12, 2026",
        location: "Coimbatore",
        price: "₹499",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
        description: "Explore modern frontend development and React technologies."
    },
    {
        id: 2,
        title: "Design Systems & Tailwind v4 Workshop",
        category: "Workshop",
        date: "Dec 18, 2026",
        location: "Online",
        price: "₹299",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
        description: "Learn modern UI design systems and practical Tailwind CSS."
    },
    {
        id: 3,
        title: "SaaS Product & Growth Conference",
        category: "Business",
        date: "Jan 09, 2027",
        location: "Chennai",
        price: "₹799",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900",
        description: "Discover product strategies, startups and business growth."
    },
    {
        id: 4,
        title: "AI Engineering & Agentic Workflows",
        category: "Technology",
        date: "Jan 22, 2027",
        location: "Online",
        price: "₹599",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900",
        description: "Understand AI engineering and intelligent automation."
    },
    {
        id: 5,
        title: "Open Source Community Meetup",
        category: "Community",
        date: "Feb 05, 2027",
        location: "Coimbatore",
        price: "Free",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900",
        description: "Meet developers and collaborate on open-source projects."
    }
];

const categories = ["All", "Technology", "Workshop", "Business", "Community"];

function ExploreEvents() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredEvents = events.filter((event) => {
        const matchesSearch = event.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || event.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen space-y-8 bg-slate-50">

            {/* Header */}
            <section className="rounded-2xl bg-gradient-to-r from-slate-950 via-blue-950 to-violet-950 p-8 text-white md:p-12">
                <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                    Discover something new
                </p>

                <h1 className="mt-3 text-3xl font-bold md:text-4xl">
                    Find Your Next Experience.
                </h1>

                <p className="mt-3 max-w-xl text-slate-300">
                    Discover workshops, technology conferences,
                    community meetups and unforgettable experiences.
                </p>

                <div className="mt-7 max-w-lg">
                    <input
                        type="text"
                        placeholder="Search for events..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white px-5 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-blue-400"
                    />
                </div>
            </section>

            {/* Categories */}
            <section>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                            Explore Events
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Find experiences that match your interests.
                        </p>
                    </div>

                    <span className="text-sm text-slate-500">
                        {filteredEvents.length} events found
                    </span>
                </div>

                <div className="flex flex-wrap gap-2">
                    {categories.map((item) => (
                        <button
                            key={item}
                            onClick={() => setCategory(item)}
                            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                                category === item
                                    ? "bg-blue-600 text-white"
                                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-600"
                            }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </section>

            {/* Event Cards */}
            <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredEvents.map((event) => (
                    <article
                        key={event.id}
                        className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        <div className="relative h-52 overflow-hidden">
                            <img
                                src={event.image}
                                alt={event.title}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />

                            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700 shadow">
                                {event.category}
                            </span>
                        </div>

                        <div className="space-y-4 p-5">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">
                                    {event.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    {event.description}
                                </p>
                            </div>

                            <div className="space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                                <p>📅 {event.date}</p>
                                <p>📍 {event.location}</p>
                            </div>

                            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                                <span className="text-lg font-bold text-slate-900">
                                    {event.price}
                                </span>

                                <Link
                                    to="/register"
                                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    Register Now
                                </Link>
                            </div>
                        </div>
                    </article>
                ))}
            </section>

            {filteredEvents.length === 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
                    <h3 className="text-lg font-semibold text-slate-800">
                        No events found
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                        Try another search or category.
                    </p>
                </div>
            )}

        </div>
    );
}

export default ExploreEvents;
