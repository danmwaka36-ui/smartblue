import {
  AlertTriangle,
  Droplets,
  Recycle,
  Waves,
  Activity,
  MapPin,
} from "lucide-react";

const metrics = [
  {
    title: "Active Alerts",
    value: "12",
    change: "+3 today",
    icon: AlertTriangle,
  },
  {
    title: "Flood Risk",
    value: "28%",
    change: "Moderate",
    icon: Droplets,
  },
  {
    title: "Waste Collection",
    value: "84%",
    change: "+8.4%",
    icon: Recycle,
  },
  {
    title: "Blue Economy Index",
    value: "76.4",
    change: "+4.2%",
    icon: Waves,
  },
];

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">COMMAND CENTER</p>
          <h1>SmartBlue Overview</h1>
          <p>
            Real-time environmental and urban intelligence
            for smarter city management.
          </p>
        </div>

        <div className="status-badge">
          <span />
          Systems Operational
        </div>
      </div>

      <section className="metric-grid">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article
              className="metric-card"
              key={metric.title}
            >
              <div className="metric-icon">
                <Icon size={22} />
              </div>

              <div>
                <span>{metric.title}</span>
                <strong>{metric.value}</strong>
                <small>{metric.change}</small>
              </div>
            </article>
          );
        })}
      </section>

      <section className="dashboard-grid">
        <article className="dashboard-panel map-preview">
          <div className="panel-header">
            <div>
              <span className="eyebrow">LIVE GIS</span>
              <h2>City Intelligence Map</h2>
            </div>

            <MapPin size={20} />
          </div>

          <div className="map-placeholder">
            <div className="map-center">
              <Activity size={32} />
              <strong>GIS Intelligence Layer</strong>
              <span>
                Live environmental data will appear here.
              </span>
            </div>
          </div>
        </article>

        <article className="dashboard-panel">
          <div className="panel-header">
            <div>
              <span className="eyebrow">SYSTEM HEALTH</span>
              <h2>Platform Status</h2>
            </div>
          </div>

          <div className="health-list">
            <div>
              <span>SmartDrain</span>
              <strong>Operational</strong>
            </div>

            <div>
              <span>Smart Waste</span>
              <strong>Operational</strong>
            </div>

            <div>
              <span>Blue Economy</span>
              <strong>Operational</strong>
            </div>

            <div>
              <span>AI Risk Engine</span>
              <strong>Operational</strong>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
