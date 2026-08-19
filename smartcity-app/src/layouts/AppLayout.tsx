import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/navigation/Sidebar";
import Topbar from "../components/navigation/Topbar";

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="smartblue-app">
      <Sidebar
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="smartblue-main">
        <Topbar
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="smartblue-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
