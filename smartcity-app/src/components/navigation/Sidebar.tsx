import {
  BarChart3,
  Droplets,
  FileText,
  Gauge,
  LayoutDashboard,
  LogOut,
  Map,
  Recycle,
  Settings,
  Waves,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { signOut } from "../../services/firebase/firebase";
import { useAuth } from "../../app/providers/AuthProvider";

interface SidebarProps {
  onClose?: () => void;
}

const navigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Command Center",
    path: "/command-center",
    icon: Gauge,
  },
  {
    label: "GIS & Maps",
    path: "/gis",
    icon: Map,
  },
  {
    label: "Drainage",
    path: "/drainage",
    icon: Droplets,
  },
  {
    label: "Waste Management",
    path: "/waste",
    icon: Recycle,
  },
  {
    label: "Blue Economy",
    path: "/blue-economy",
    icon: Waves,
  },
  {
    label: "Analytics",
    path: "/analytics",
    icon: BarChart3,
  },
  {
    label: "Reports",
    path: "/reports",
    icon: FileText,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar({ onClose }: SidebarProps) {
  const { user } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <aside className="smartblue-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <div className="brand-mark">SB</div>

          <div>
            <strong>SmartBlue</strong>
            <span>Smart City Intelligence</span>
          </div>
        </div>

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

      <div className="sidebar-user">
        <div className="sidebar-avatar">
          {(user?.displayName || "U")
            .charAt(0)
            .toUpperCase()}
        </div>

        <div>
          <strong>
            {user?.displayName || "SmartBlue User"}
          </strong>

          <span>{user?.role || "citizen"}</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button
          type="button"
          className="sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>

        <small>SmartBlue v1.0</small>
      </div>
    </aside>
  );
}