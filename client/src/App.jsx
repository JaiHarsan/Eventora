
import { BrowserRouter, Route, Routes } from "react-router-dom";

import ErrorBoundary from "@/component/ErrorBoundary";
import MainLayout from "@/component/MainLayout";
import ProtectedRoute from "@/component/ProtectedRoute";

import LandingPage from "@/pages/LandingPage";
import Dashboard from "@/pages/Dashboard";
import ExploreEvents from "@/pages/ExploreEvents";
import MyEvents from "@/pages/MyEvents";
import Favorites from "@/pages/Favorites";
import Settings from "@/pages/Settings";
import EventRegistration from "@/pages/EventRegistration";
import Audience from "@/pages/Audience";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import TaskSummarizer from "@/pages/TaskSummarizer";
import NotFound from "@/pages/NotFound";

function App() {
    return (
        <ErrorBoundary>
            <BrowserRouter>
                <Routes>

                    {/* Public Landing Page */}
                    <Route path="/" element={<LandingPage />} />

                    {/* Authentication */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    {/* Protected Workspace */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<MainLayout />}>

                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/explore" element={<ExploreEvents />} />
                            <Route path="/my-events" element={<MyEvents />} />
                            <Route path="/favorites" element={<Favorites />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route path="/register" element={<EventRegistration />} />
                            <Route path="/audience" element={<Audience />} />
                            <Route path="/ai-summarizer" element={<TaskSummarizer />} />

                        </Route>
                    </Route>

                    <Route path="*" element={<NotFound />} />

                </Routes>
            </BrowserRouter>
        </ErrorBoundary>
    );
}

export default App;
