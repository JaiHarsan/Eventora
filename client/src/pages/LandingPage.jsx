
import { Link } from "react-router-dom";

function LandingPage() {
    return (
        <div className="min-h-screen bg-white">

            {/* Navbar */}
            <nav className="flex items-center justify-between border-b border-slate-100 px-6 py-5 md:px-16">
                <Link to="/" className="text-2xl font-bold text-slate-950">
                    Eventora<span className="text-blue-600">.</span>
                </Link>

                <div className="flex items-center gap-5">
                    <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600">
                        Explore
                    </Link>
                    <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600">
                        Login
                    </Link>
                    <Link to="/signup" className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
                        Sign Up
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative flex min-h-[580px] items-center overflow-hidden bg-slate-950 px-6 md:px-16">
                <img
                    src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1800"
                    alt="Live event audience"
                    className="absolute inset-0 h-full w-full object-cover opacity-35"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />

                <div className="relative z-10 max-w-2xl py-20 text-white">
                    <p className="font-semibold uppercase tracking-widest text-blue-300">
                        Discover · Connect · Experience
                    </p>

                    <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
                        Discover Events.
                        <span className="block text-blue-400">
                            Create Memories.
                        </span>
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-slate-300">
                        Find exciting events, explore new experiences,
                        connect with people and make every moment memorable.
                        Your next experience starts with Eventora.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link to="/login" className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700">
                            Explore Events
                        </Link>

                        <Link to="/signup" className="rounded-lg border border-white/70 px-7 py-3 font-semibold text-white hover:bg-white hover:text-slate-950">
                            Get Started
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="px-6 py-20 md:px-16">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="font-semibold uppercase tracking-widest text-blue-600">
                        Why Eventora?
                    </p>
                    <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">
                        Everything Happens Here
                    </h2>
                    <p className="mt-4 text-slate-500">
                        Discover events, connect with communities and create
                        memorable experiences in one place.
                    </p>
                </div>

                <div className="mt-12 grid gap-7 md:grid-cols-3">
                    {[
                        {
                            title: "Discover Events",
                            description: "Find conferences, workshops and experiences that match your interests.",
                            image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700"
                        },
                        {
                            title: "Easy Registration",
                            description: "Register for your favourite events with a simple process.",
                            image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=700"
                        },
                        {
                            title: "Manage Events",
                            description: "Organize events and stay connected with your audience.",
                            image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=700"
                        }
                    ].map((feature) => (
                        <div key={feature.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                            <img
                                src={feature.image}
                                alt={feature.title}
                                className="h-48 w-full object-cover"
                            />
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-slate-900">
                                    {feature.title}
                                </h3>
                                <p className="mt-3 text-sm leading-6 text-slate-500">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Call to Action */}
            <section className="mx-6 mb-16 rounded-2xl bg-gradient-to-r from-slate-950 to-blue-950 px-6 py-14 text-center text-white md:mx-16">
                <h2 className="text-3xl font-bold">
                    Ready for your next experience?
                </h2>
                <p className="mt-3 text-slate-300">
                    Join Eventora and discover what's happening around you.
                </p>
                <Link to="/signup" className="mt-7 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold hover:bg-blue-700">
                    Join Eventora
                </Link>
            </section>

            {/* Footer */}
            <footer className="bg-slate-950 px-6 py-9 text-center text-slate-300">
                <h2 className="text-2xl font-bold text-white">
                    Eventora<span className="text-blue-400">.</span>
                </h2>
                <p className="mt-2 text-sm">
                    Discover Events. Create Memories.
                </p>
                <p className="mt-5 text-xs text-slate-500">
                    © 2026 Eventora. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

export default LandingPage;
