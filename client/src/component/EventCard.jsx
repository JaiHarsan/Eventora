
import { Link } from "react-router-dom";

export const EventCard = ({ event }) => {
    if (!event) return null;

    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">

            <div className="h-2 bg-gradient-to-r from-blue-600 to-violet-600" />

            <div className="p-5">

                <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {event.category}
                </span>

                <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {event.title}
                </h3>

                <div className="mt-3 space-y-2 text-sm text-slate-600">
                    <p>📅 {event.date}</p>
                    <p>📍 {event.location}</p>
                </div>

                <div className="mt-5">
                    <Link
                        to="/register"
                        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Register Now
                    </Link>
                </div>

            </div>
        </div>
    );
};
