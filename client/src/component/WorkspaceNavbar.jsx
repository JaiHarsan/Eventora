
import { Link } from "react-router-dom";
import NotificationBell from "@/component/NotificationBell";

function WorkspaceNavbar({ onMenuClick }) {
    return (
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm md:px-6">

            <div className="flex items-center gap-4">

                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open navigation menu"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 md:hidden"
                >
                    ☰
                </button>

                <Link
                    to="/dashboard"
                    className="text-xl font-bold tracking-tight text-slate-950"
                >
                    Eventora<span className="text-blue-600">.</span>
                </Link>

            </div>

            <div className="flex items-center gap-4">

                <NotificationBell />

                <span className="hidden rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 sm:block">
                    Workspace
                </span>

            </div>

        </header>
    );
}

export default WorkspaceNavbar;
