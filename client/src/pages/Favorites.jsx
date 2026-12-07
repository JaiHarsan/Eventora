
import { events } from "@/data/events";
import { EventCard } from "@/component/EventCard";

function Favorites() {
    const favoriteEvents = events.filter((event) => event.isFavorite);

    return (
        <div className="space-y-6">

            <div>
                <h2 className="text-2xl font-bold text-slate-900">
                    Favorites
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Events you saved to your favorites list.
                </p>
            </div>

            {favoriteEvents.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                    <h3 className="font-semibold text-slate-800">
                        No favorite events yet
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                        Save events you like to find them here.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {favoriteEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            )}

        </div>
    );
}

export default Favorites;
