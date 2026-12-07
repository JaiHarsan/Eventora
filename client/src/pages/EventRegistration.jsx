
import { Link } from "react-router-dom";
import { EventRegistrationForm } from "@/forms/EventRegistrationForm";

function EventRegistration() {
    return (
        <div className="min-h-screen bg-slate-50 p-5 md:p-8">
            <div className="mx-auto max-w-3xl">

                <Link
                    to="/dashboard"
                    className="mb-6 inline-flex text-sm font-semibold text-blue-600 hover:text-violet-600"
                >
                    ← Back to Dashboard
                </Link>

                <div className="mb-7 rounded-2xl bg-gradient-to-r from-slate-950 to-blue-950 p-8 text-white">
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                        Join the experience
                    </p>
                    <h1 className="mt-3 text-3xl font-bold">
                        Event Registration
                    </h1>
                    <p className="mt-2 text-sm text-slate-300">
                        Choose your event and reserve your place.
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
                    <EventRegistrationForm />
                </div>

            </div>
        </div>
    );
}

export default EventRegistration;
