
import { useState } from "react";
import { Outlet } from "react-router-dom";

import WorkspaceNavbar from "@/component/WorkspaceNavbar";
import { Sidebar } from "@/component/Sidebar";

function MainLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
            <WorkspaceNavbar
                onMenuClick={() => setSidebarOpen(!sidebarOpen)}
            />

            <div className="flex flex-1">
                <Sidebar
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                <main className="min-w-0 flex-1 overflow-x-hidden bg-slate-50 p-4 md:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default MainLayout;
