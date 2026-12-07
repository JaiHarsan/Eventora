
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/userApi";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const result = await loginUser(formData);

            console.log("Logged in user:", result.user);

            navigate("/explore", { replace: true });

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">

            <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2">

                {/* Left Side - Event Image */}
                <div className="relative hidden min-h-[600px] md:block">

                    <img
                        src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1200"
                        alt="People enjoying a live event"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

                    <div className="absolute bottom-12 left-10 right-10 text-white">

                        <h1 className="text-4xl font-bold leading-tight">
                            Discover Events.
                            <span className="block text-blue-400">
                                Create Memories.
                            </span>
                        </h1>

                        <p className="mt-4 text-gray-200">
                            Find exciting events, connect with people
                            and experience moments worth remembering.
                        </p>

                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="flex flex-col justify-center px-7 py-12 sm:px-12 md:px-14">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="mb-10 text-3xl font-bold text-blue-600"
                    >
                        Eventora<span className="text-slate-900">.</span>
                    </Link>

                    <div className="mb-8">

                        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
                            Welcome Back
                        </p>

                        <h2 className="text-3xl font-bold text-slate-900">
                            Login to your account
                        </h2>

                        <p className="mt-3 text-sm text-slate-500">
                            Enter your details to continue exploring events.
                        </p>

                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Password
                            </label>

                            <div className="relative">

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-20 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-blue-600 hover:text-blue-800"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>

                            </div>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    {/* Message */}
                    {message && (
                        <p
                            role="status"
                            className="mt-5 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600"
                        >
                            {message}
                        </p>
                    )}

                    {/* Signup Link */}
                    <p className="mt-8 text-center text-sm text-slate-600">
                        Don't have an account?{" "}
                        <Link
                            to="/signup"
                            className="font-semibold text-blue-600 hover:text-blue-800"
                        >
                            Create an account
                        </Link>
                    </p>

                    {/* Back to Home */}
                    <Link
                        to="/"
                        className="mt-6 text-center text-sm text-slate-500 hover:text-blue-600"
                    >
                        ← Back to Home
                    </Link>

                </div>
            </div>
        </div>
    );
}

export default Login;
