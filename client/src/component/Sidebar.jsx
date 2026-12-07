
import { NavLink } from "react-router-dom";

export const Sidebar = ({ isOpen, onClose }) => {
    const linkClass = ({ isActive }) =>
        `flex items-center rounded-lg px-4 py-3 text-sm font-medium transition ${
            isActive
                ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`;

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/50 md:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-30 w-60 border-r border-slate-800 bg-slate-950 p-4 md:static md:block ${
                    isOpen ? "block" : "hidden"
                }`}
            >
                <div className="mb-8 border-b border-slate-800 px-3 pb-5">
                    <h2 className="text-2xl font-bold text-white">
                        Eventora<span className="text-blue-400">.</span>
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                        Event Management Workspace
                    </p>
                </div>

                <p className="mb-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Workspace
                </p>

                <nav className="space-y-2">
                    <NavLink to="/dashboard" end onClick={onClose} className={linkClass}>
                        <span className="mr-3">▦</span> Dashboard
                    </NavLink>

                    <NavLink to="/explore" onClick={onClose} className={linkClass}>
                        <span className="mr-3">◈</span> Explore Events
                    </NavLink>

                    <NavLink to="/my-events" onClick={onClose} className={linkClass}>
                        <span className="mr-3">▣</span> My Events
                    </NavLink>

                    <NavLink to="/favorites" onClick={onClose} className={linkClass}>
                        <span className="mr-3">♡</span> Favorites
                    </NavLink>

                    <NavLink to="/register" onClick={onClose} className={linkClass}>
                        <span className="mr-3">＋</span> Register Event
                    </NavLink>

                    <NavLink to="/audience" onClick={onClose} className={linkClass}>
                        <span className="mr-3">♧</span> Audience
                    </NavLink>

                    <NavLink to="/ai-summarizer" onClick={onClose} className={linkClass}>
                        <span className="mr-3">✧</span> AI Assistance
                    </NavLink>

                    <div className="my-5 border-t border-slate-800" />

                    <NavLink to="/settings" onClick={onClose} className={linkClass}>
                        <span className="mr-3">⚙</span> Settings
                    </NavLink>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
