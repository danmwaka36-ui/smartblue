import {
  ChevronLeft,
  ChevronRight,
  LogOut,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { signOut } from "../../services/firebase/firebase";
import { useAuth } from "../../app/providers/AuthProvider";
import { platformNavigation } from "../../config/platformNavigation";
import { useState } from "react";

interface SidebarProps {
  onClose?: () => void;
}

const sectionLabels = {
  core: "COMMAND",
  intelligence: "INTELLIGENCE",
  monitoring: "MONITORING",
  data: "DATA & REPORTS",
  platform: "PLATFORM",
};

export default function Sidebar({ onClose }: SidebarProps) {
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    await signOut();
  };

  const sections = [
    "core",
    "intelligence",
    "monitoring",
    "data",
    "platform",
  ] as const;

  return (
    <aside
      className={`smartblue-sidebar ${
        collapsed ? "sidebar-collapsed" : ""
      }`}
    >
      <div className="sidebar-header">
        <NavLink
          to="/dashboard"
          className="sidebar-brand"
          onClick={onClose}
          title="SmartBlue Command Center"
        >
          <div className="brand-mark">SB</div>

          <div className="brand-copy">
            <strong>SmartBlue</strong>
            <span>Environmental Intelligence</span>
          </div>
        </NavLink>

        {onClose && (
          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <button
        type="button"
        className="sidebar-collapse"
        onClick={() => setCollapsed((value) => !value)}
        aria-label={
          collapsed ? "Expand sidebar" : "Collapse sidebar"
        }
      >
        {collapsed ? (
          <ChevronRight size={17} />
        ) : (
          <ChevronLeft size={17} />
        )}
      </button>

      <div className="sidebar-user">
        <div className="sidebar-avatar">
          {(user?.displayName || "U")
            .charAt(0)
            .toUpperCase()}
        </div>

        <div className="sidebar-user-copy">
          <strong>
            {user?.displayName || "SmartBlue User"}
          </strong>

          <span>
            {user?.role || "environmental analyst"}
          </span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {sections.map((section) => {
          const items = platformNavigation.filter(
            (item) => item.section === section,
          );

          if (!items.length) return null;

          return (
            <div className="sidebar-section" key={section}>
              <span className="sidebar-section-label">
                {sectionLabels[section]}
              </span>

              {items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    title={
                      collapsed
                        ? `${item.label} — ${item.description}`
                        : item.description
                    }
                    className={({ isActive }) =>
                      `sidebar-link ${
                        isActive ? "active" : ""
                      }`
                    }
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button
          type="button"
          className="sidebar-logout"
          onClick={handleLogout}
          title={collapsed ? "Sign out" : undefined}
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>

        <small>SMARTBLUE · V1.0</small>
      </div>
    </aside>
  );
}
