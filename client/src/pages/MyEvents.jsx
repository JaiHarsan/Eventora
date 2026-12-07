
import { events } from "@/data/events";
import { EventCard } from "@/component/EventCard";

function MyEvents() {
    const myEvents = events.filter((event) => event.isRegistered);

    return (
        <div className="space-y-6">

            <div>
                <h2 className="text-2xl font-bold text-slate-900">
                    My Events
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Events you have registered to attend.
                </p>
            </div>

            {myEvents.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                    <h3 className="font-semibold text-slate-800">
                        No registered events
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                        You have not registered for any events yet.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {myEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            )}

        </div>
    );
}

export default MyEvents;
