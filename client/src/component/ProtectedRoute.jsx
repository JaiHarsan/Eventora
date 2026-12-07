
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import axios from "axios";

function ProtectedRoute() {
    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const checkAuthentication = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/users/profile",
                    {
                        withCredentials: true
                    }
                );

                if (isMounted && response.status === 200) {
                    setIsAuthenticated(true);
                }
            } catch (error) {
                console.error(
                    "Authentication check failed:",
                    error.response?.data || error.message
                );

                if (isMounted) {
                    setIsAuthenticated(false);
                }
            }
        };

        checkAuthentication();

        return () => {
            isMounted = false;
        };
    }, []);

    if (isAuthenticated === null) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-gray-500">
                    Checking authentication...
                </p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
