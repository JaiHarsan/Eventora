
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 md:px-16">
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

                <Link
                    to="/signup"
                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    Sign Up
                </Link>
            </div>
        </header>
    );
}

export default Navbar;
