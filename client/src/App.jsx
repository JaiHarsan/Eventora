
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ErrorBoundary from "@/component/ErrorBoundary";
import MainLayout from "@/component/MainLayout";
import Dashboard from "@/pages/Dashboard";
import ExploreEvents from "@/pages/ExploreEvents";
import MyEvents from "@/pages/MyEvents";
import Favorites from "@/pages/Favorites";
import Settings from "@/pages/Settings";
import EventRegistration from "@/pages/EventRegistration";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";
import Signup from "@/pages/Signup";
import TaskSummarizer from "./pages/TaskSummarizer";

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/explore" element={<ExploreEvents />} />
            <Route path="/my-events" element={<MyEvents />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* Event registration */}
          <Route path="/register" element={<EventRegistration />} />

          {/* User login */}
          <Route path="/login" element={<Login />} />

          {/* <Route path="*" element={<NotFound />} /> */}
          <Route path="/signup" element={<Signup />} />

          <Route path="/ai-summarizer" element={<TaskSummarizer />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
