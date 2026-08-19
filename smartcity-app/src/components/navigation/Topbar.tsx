import {
  Bell,
  Menu,
  Search,
} from "lucide-react";
import { useAuth } from "../../app/providers/AuthProvider";

interface TopbarProps {
  onMenuClick?: () => void;
}

export default function Topbar({
  onMenuClick,
}: TopbarProps) {
  const { user } = useAuth();

  return (
    <header className="smartblue-topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div className="topbar-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search SmartBlue..."
            aria-label="Search"
          />
        </div>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="topbar-icon-button"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="notification-dot" />
        </button>

        <div className="topbar-profile">
          <div className="topbar-avatar">
            {(user?.displayName || "U").charAt(0).toUpperCase()}
          </div>

          <div className="topbar-user-info">
            <strong>
              {user?.displayName || "SmartBlue User"}
            </strong>
            <span>{user?.role || "citizen"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
