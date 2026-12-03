
import { Link } from "react-router-dom";

function Navbar({ onMenuClick }) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-4">

      {/* Eventora Logo */}
      <Link
        to="/"
        className="text-lg font-bold text-green-600"
      >
        Eventora
      </Link>

      {/* Navigation */}
      <div className="flex items-center gap-4">

        {/* Login Button */}
        <Link
          to="/login"
          className="rounded-md border border-green-600 px-4 py-2 text-sm font-medium text-green-600 hover:bg-green-50"
        >
          Login
        </Link>

        {/* Sign Up Button */}
        <Link
          to="/signup"
          className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Sign Up
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={onMenuClick}
          className="border border-gray-300 px-2 py-1 text-sm text-black md:hidden"
        >
          Menu
        </button>

      </div>
    </header>
  );
}

export default Navbar;
