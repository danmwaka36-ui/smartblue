import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  Camera,
  ChevronRight,
  CircleAlert,
  Cpu,
  Leaf,
  MapPinned,
  Network,
  Radio,
  ShieldCheck,
  Trash2,
  Waves,
} from "lucide-react";

import {
  aiInsights,
  environmentalAlerts,
  intelligenceMetrics,
  sensorNodes,
} from "../../services/intelligence/mockData";

import "./dashboard.css";

const statusClass = (status: string) => `status-${status}`;

export default function Dashboard() {
  return (
    <div className="smartblue-dashboard">
      <section className="dashboard-hero">
        <div>
          <div className="eyebrow">
            <Radio size={15} />
            LIVE ENVIRONMENTAL INTELLIGENCE
          </div>

          <h1>SmartBlue Intelligence Command Center</h1>

          <p>
            A unified environmental intelligence layer connecting climate
            resilience, waste intelligence, biodiversity, IoT sensors, GIS and
            artificial intelligence.
          </p>
        </div>

        <div className="command-status">
          <div className="command-status-icon">
            <ShieldCheck size={24} />
          </div>

          <div>
            <span>Platform Status</span>
            <strong>Operational</strong>
          </div>

          <div className="live-dot" />
        </div>
      </section>

      <section className="metrics-grid">
        {intelligenceMetrics.map((metric, index) => {
          const icons = [
            <Leaf size={22} />,
            <AlertTriangle size={22} />,
            <Network size={22} />,
            <MapPinned size={22} />,
          ];

          return (
            <article className="metric-card" key={metric.id}>
              <div className={`metric-icon ${statusClass(metric.status)}`}>
                {icons[index]}
              </div>

              <div className="metric-content">
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>

                {metric.change && (
                  <small
                    className={
                      metric.trend === "up"
                        ? "trend-up"
                        : metric.trend === "down"
                          ? "trend-down"
                          : "trend-neutral"
                    }
                  >
                    {metric.trend === "up" && <ArrowUpRight size={14} />}
                    {metric.trend === "down" && <ArrowDownRight size={14} />}
                    {metric.change}
                  </small>
                )}
              </div>

              <p>{metric.description}</p>
            </article>
          );
        })}
      </section>

      <section className="intelligence-layout">
        <div className="intelligence-main">
          <div className="section-heading">
            <div>
              <span className="section-kicker">SYSTEM OVERVIEW</span>
              <h2>Environmental Intelligence Network</h2>
            </div>

            <button className="text-action">
              Open Command Center
              <ChevronRight size={17} />
            </button>
          </div>

          <div className="ecosystem-grid">
            <article className="ecosystem-card smartdrain">
              <div className="ecosystem-icon">
                <Waves size={24} />
              </div>

              <div className="ecosystem-content">
                <span>SMARTDRAIN</span>
                <h3>Drainage Intelligence</h3>
                <p>
                  Monitor water levels, flood risks, blockages and environmental
                  anomalies.
                </p>
              </div>

              <div className="ecosystem-footer">
                <span className="module-live">
                  <span className="pulse-dot" />
                  Monitoring ready
                </span>
                <ChevronRight size={18} />
              </div>
            </article>

            <article className="ecosystem-card smartbins">
              <div className="ecosystem-icon">
                <Trash2 size={24} />
              </div>

              <div className="ecosystem-content">
                <span>SMARTBINS</span>
                <h3>Waste Intelligence</h3>
                <p>
                  Track capacity, waste patterns, collection efficiency and
                  future sensor data.
                </p>
              </div>

              <div className="ecosystem-footer">
                <span className="module-live">
                  <span className="pulse-dot" />
                  Intelligence ready
                </span>
                <ChevronRight size={18} />
              </div>
            </article>

            <article className="ecosystem-card blueeconomy">
              <div className="ecosystem-icon">
                <Leaf size={24} />
              </div>

              <div className="ecosystem-content">
                <span>BLUE ECONOMY</span>
                <h3>Coastal & Biodiversity</h3>
                <p>
                  Connect ecosystem observations, biodiversity monitoring and
                  coastal intelligence.
                </p>
              </div>

              <div className="ecosystem-footer">
                <span className="module-live">
                  <span className="pulse-dot" />
                  Monitoring ready
                </span>
                <ChevronRight size={18} />
              </div>
            </article>
          </div>

          <div className="sensor-panel">
            <div className="panel-heading">
              <div>
                <div className="panel-title">
                  <Cpu size={19} />
                  <h2>Sensor & IoT Network</h2>
                </div>

                <p>
                  Hardware-ready architecture for ESP32, ESP32-CAM and
                  biodiversity monitoring devices.
                </p>
              </div>

              <div className="network-status">
                <span className="pulse-dot" />
                21 nodes online
              </div>
            </div>

            <div className="sensor-list">
              {sensorNodes.map((sensor) => (
                <article className="sensor-row" key={sensor.id}>
                  <div className="sensor-type">
                    {sensor.type === "camera" && <Camera size={19} />}
                    {sensor.type === "water" && <Waves size={19} />}
                    {sensor.type === "waste" && <Trash2 size={19} />}
                    {sensor.type === "biodiversity" && <Leaf size={19} />}
                    {sensor.type === "environmental" && <Activity size={19} />}
                    {sensor.type === "weather" && <Activity size={19} />}
                  </div>

                  <div className="sensor-info">
                    <strong>{sensor.name}</strong>
                    <span>{sensor.location}</span>
                  </div>

                  <div className="sensor-reading">
                    <strong>{sensor.value}</strong>
                    <span>{sensor.lastReading}</span>
                  </div>

                  <div className={`sensor-status ${statusClass(sensor.status)}`}>
                    <span />
                    {sensor.status}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <aside className="intelligence-sidebar">
          <section className="ai-panel">
            <div className="ai-panel-header">
              <div className="ai-icon">
                <BrainCircuit size={22} />
              </div>

              <div>
                <span>SMARTBLUE AI</span>
                <h2>Intelligence Engine</h2>
              </div>

              <div className="ai-live">
                <span />
                LIVE
              </div>
            </div>

            <p className="ai-intro">
              AI-assisted interpretation of environmental, IoT and ecosystem
              intelligence.
            </p>

            <div className="ai-insights-list">
              {aiInsights.map((insight) => (
                <article
                  className={`ai-insight priority-${insight.priority}`}
                  key={insight.id}
                >
                  <div className="insight-top">
                    <span>{insight.category}</span>
                    <strong>{insight.confidence}% confidence</strong>
                  </div>

                  <h3>{insight.title}</h3>
                  <p>{insight.summary}</p>
                </article>
              ))}
            </div>

            <button className="primary-action">
              <BrainCircuit size={17} />
              Open AI Intelligence
            </button>
          </section>

          <section className="alerts-panel">
            <div className="panel-title">
              <CircleAlert size={19} />
              <h2>Priority Alerts</h2>
            </div>

            <div className="alert-list">
              {environmentalAlerts.map((alert) => (
                <article className="alert-item" key={alert.id}>
                  <div className={`alert-severity severity-${alert.severity}`} />

                  <div className="alert-content">
                    <div className="alert-meta">
                      <span>{alert.source}</span>
                      <time>{alert.timestamp}</time>
                    </div>

                    <h3>{alert.title}</h3>
                    <p>{alert.location}</p>
                  </div>
                </article>
              ))}
            </div>

            <button className="text-action full-width">
              View all alerts
              <ChevronRight size={17} />
            </button>
          </section>
        </aside>
      </section>
    </div>
  );
}
