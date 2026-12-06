
import { Link } from "react-router-dom";

function LandingPage() {
    return (
        <div className="min-h-screen bg-white">

            {/* Navbar */}
            <nav className="flex items-center justify-between px-6 py-5 md:px-16">
                <h1 className="text-2xl font-bold text-green-600">
                    Eventora
                </h1>

                <div className="flex items-center gap-5">
                    <Link to="/explore" className="text-gray-700 hover:text-green-600">
                        Explore
                    </Link>

                    <Link to="/login" className="text-gray-700 hover:text-green-600">
                        Login
                    </Link>

                    <Link
                        to="/signup"
                        className="rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700"
                    >
                        Sign Up
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative flex min-h-[550px] items-center overflow-hidden bg-gray-900 px-6 md:px-16">

                <img
                    src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1800"
                    alt="Live event audience"
                    className="absolute inset-0 h-full w-full object-cover opacity-40"
                />

                <div className="relative z-10 max-w-2xl py-20 text-white">

                    <p className="mb-4 font-semibold uppercase tracking-widest text-green-400">
                        Discover · Connect · Experience
                    </p>

                    <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                        Discover Events.
                        <span className="block text-green-400">
                            Create Memories.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-lg text-gray-200">
                        Find exciting events, explore new experiences,
                        connect with people and make every moment memorable.
                        Your next experience starts with Eventora.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            to="/explore"
                            className="rounded-lg bg-green-600 px-7 py-3 font-semibold text-white hover:bg-green-700"
                        >
                            Explore Events
                        </Link>

                        <Link
                            to="/signup"
                            className="rounded-lg border border-white px-7 py-3 font-semibold text-white hover:bg-white hover:text-gray-900"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="px-6 py-20 text-center md:px-16">
                <h2 className="text-3xl font-bold text-gray-900">
                    Everything Happens Here
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                    From exciting college events to technology meetups
                    and memorable experiences, Eventora helps you discover
                    events that match your interests.
                </p>

                <div className="mt-12 grid gap-8 md:grid-cols-3">

                    <div className="rounded-xl bg-gray-50 p-7">
                        <h3 className="text-xl font-semibold text-gray-900">
                            Discover Events
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Explore upcoming events and find experiences
                            that interest you.
                        </p>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-7">
                        <h3 className="text-xl font-semibold text-gray-900">
                            Register Easily
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Find event details and register for your
                            favourite experiences.
                        </p>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-7">
                        <h3 className="text-xl font-semibold text-gray-900">
                            Manage Events
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Organize and manage events with Eventora's
                            event management features.
                        </p>
                    </div>

                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 px-6 py-8 text-center text-gray-300">
                <h2 className="text-xl font-bold text-white">Eventora</h2>
                <p className="mt-2 text-sm">
                    Discover Events. Create Memories.
                </p>
                <p className="mt-4 text-xs text-gray-400">
                    © 2026 Eventora. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

export default LandingPage;
