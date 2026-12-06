
import { BrowserRouter, Route, Routes } from "react-router-dom";

import ErrorBoundary from "@/component/ErrorBoundary";
import MainLayout from "@/component/MainLayout";

import LandingPage from "@/pages/LandingPage";
import Dashboard from "@/pages/Dashboard";
import ExploreEvents from "@/pages/ExploreEvents";
import MyEvents from "@/pages/MyEvents";
import Favorites from "@/pages/Favorites";
import Settings from "@/pages/Settings";
import EventRegistration from "@/pages/EventRegistration";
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

                    {/* Application Dashboard and Pages */}
                    <Route element={<MainLayout />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/explore" element={<ExploreEvents />} />
                        <Route path="/my-events" element={<MyEvents />} />
                        <Route path="/favorites" element={<Favorites />} />
                        <Route path="/settings" element={<Settings />} />
                    </Route>

                    {/* Other Pages */}
                    <Route path="/register" element={<EventRegistration />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/ai-summarizer" element={<TaskSummarizer />} />

                    {/* Not Found */}
                    <Route path="*" element={<NotFound />} />

                </Routes>
            </BrowserRouter>
        </ErrorBoundary>
    );
}

export default App;
