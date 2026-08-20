import {
  Bell,
  Menu,
  Search,
  ShieldCheck,
  Wifi,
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
          aria-label="Open SmartBlue navigation"
        >
          <Menu size={22} />
        </button>

        <div className="topbar-search">
          <Search size={17} />

          <input
            type="search"
            placeholder="Search intelligence, locations, sensors..."
            aria-label="Search SmartBlue"
          />

          <kbd>⌘ K</kbd>
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-system-status">
          <span className="system-status-dot" />

          <div>
            <strong>Systems operational</strong>
            <span>
              <Wifi size={12} />
              21 devices online
            </span>
          </div>
        </div>

        <div className="topbar-ai-status">
          <ShieldCheck size={16} />
          AI Ready
        </div>

        <button
          type="button"
          className="topbar-icon-button"
          aria-label="View environmental alerts"
        >
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="topbar-profile">
          <div className="topbar-avatar">
            {(user?.displayName || "U")
              .charAt(0)
              .toUpperCase()}
          </div>

          <div className="topbar-user-info">
            <strong>
              {user?.displayName || "SmartBlue User"}
            </strong>

            <span>
              {user?.role || "Environmental Analyst"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
