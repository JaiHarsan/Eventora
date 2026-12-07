
import { useEffect } from "react";

import { events } from "@/data/events";
import { StatusCard } from "@/component/StatusCard";
import { EventCard } from "@/component/EventCard";
import socket from "@/services/Socket";
import ActivityFeed from "@/component/ActivityFeed";
import NotificationPanel from "@/component/NotificationPanel";

function Dashboard() {
    const myEventsCount = events.filter((e) => e.isRegistered).length;
    const favoritesCount = events.filter((e) => e.isFavorite).length;
    const upcomingEvents = events.slice(0, 3);

    useEffect(() => {
        const handleConnect = () => {
            console.log("Socket connected:", socket.id);
        };

        const handleConnectError = (error) => {
            console.log("Socket connection error:", error.message);
        };

        socket.on("connect", handleConnect);
        socket.on("connect_error", handleConnectError);
        socket.connect();

        return () => {
            socket.off("connect", handleConnect);
            socket.off("connect_error", handleConnectError);
        };
    }, []);

    return (
        <div className="space-y-8">

            {/* Welcome Banner */}
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-950 via-blue-950 to-violet-950 p-8 text-white md:p-10">
                <div className="relative z-10 max-w-2xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                        Eventora Workspace
                    </p>

                    <h1 className="mt-3 text-3xl font-bold md:text-4xl">
                        Welcome back!
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-300 md:text-base">
                        Manage your events, discover new experiences and
                        stay connected with your community.
                    </p>

                    <p className="mt-6 inline-block rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white">
                        Your event journey starts here
                    </p>
                </div>

                <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
                <div className="absolute -bottom-24 right-40 h-56 w-56 rounded-full bg-blue-400/20 blur-3xl" />
            </section>

            {/* Statistics */}
            <section>
                <h2 className="mb-4 text-xl font-bold text-slate-900">
                    Overview
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-blue-100 bg-white p-1 shadow-sm">
                        <StatusCard title="Total Events" value={events.length} />
                    </div>

                    <div className="rounded-xl border border-violet-100 bg-white p-1 shadow-sm">
                        <StatusCard title="My Events" value={myEventsCount} />
                    </div>

                    <div className="rounded-xl border border-amber-100 bg-white p-1 shadow-sm">
                        <StatusCard title="Favorites" value={favoritesCount} />
                    </div>
                </div>
            </section>

            {/* Upcoming Events */}
            <section>
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            Upcoming Events
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Don't miss out on what's happening next.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {upcomingEvents.map((event) => (
                        <div
                            key={event.id}
                            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <EventCard event={event} />
                        </div>
                    ))}
                </div>
            </section>

            {/* Activity and Notifications */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
                    <ActivityFeed />
                </div>

                <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
                    <NotificationPanel />
                </div>
            </section>

        </div>
    );
}

export default Dashboard;
