import { BrowserRouter, Route, Routes } from "react-router-dom";
import ErrorBoundary from "@/component/ErrorBoundary";
import MainLayout from "@/component/MainLayout";
import Dashboard from "@/pages/Dashboard";
import ExploreEvents from "@/pages/ExploreEvents";
import MyEvents from "@/pages/MyEvents";
import Favorites from "@/pages/Favorites";
import Settings from "@/pages/Settings";
import EventRegistration from "@/pages/EventRegistration";
import NotFound from "@/pages/NotFound";
// import Audience from "@/component/Audience";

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

          <Route path="/register" element={<EventRegistration />} />
          {/* <Route path="/audience" element = {<Audience/>}/> */}
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
