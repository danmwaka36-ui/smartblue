import {
  Activity,
  ArrowRight,
  BrainCircuit,
  Leaf,
  Map,
  Recycle,
  Settings,
  Waves,
  Wifi,
} from "lucide-react";
import { useLocation } from "react-router-dom";

const workspaceConfig: Record<
  string,
  {
    eyebrow: string;
    title: string;
    description: string;
    icon: typeof Activity;
  }
> = {
  "/gis": {
    eyebrow: "SPATIAL INTELLIGENCE",
    title: "Live GIS Intelligence",
    description:
      "The spatial intelligence layer for environmental assets, sensor nodes, ecosystems, risk zones and monitored areas.",
    icon: Map,
  },
  "/ai": {
    eyebrow: "ARTIFICIAL INTELLIGENCE",
    title: "AI Intelligence Engine",
    description:
      "A decision-support layer for anomaly detection, environmental prediction, image analysis and recommended actions.",
    icon: BrainCircuit,
  },
  "/alerts": {
    eyebrow: "EARLY WARNING",
    title: "Alerts & Environmental Risk",
    description:
      "Centralized environmental alerts, risk events, escalation workflows and recommended responses.",
    icon: Activity,
  },
  "/smartdrain": {
    eyebrow: "SMARTDRAIN INTELLIGENCE",
    title: "SmartDrain",
    description:
      "Flood, drainage and water-condition intelligence prepared for real-time IoT telemetry.",
    icon: Waves,
  },
  "/smartbins": {
    eyebrow: "SMARTBINS INTELLIGENCE",
    title: "SmartBins",
    description:
      "Waste-level, segregation and collection intelligence powered by connected devices and field observations.",
    icon: Recycle,
  },
  "/biodiversity": {
    eyebrow: "BIODIVERSITY INTELLIGENCE",
    title: "Biodiversity Intelligence",
    description:
      "Monitor ecosystems, species observations, mangrove health and future camera-based biodiversity analysis.",
    icon: Leaf,
  },
  "/blue-economy": {
    eyebrow: "BLUE ECONOMY INTELLIGENCE",
    title: "Blue Economy",
    description:
      "Connect coastal ecosystems, marine resources, livelihoods and environmental indicators into one intelligence layer.",
    icon: Waves,
  },
  "/devices": {
    eyebrow: "DEVICE INTELLIGENCE",
    title: "IoT & Sensor Network",
    description:
      "Manage SmartBlue's future ESP32, ESP32-CAM, water, waste, environmental and biodiversity sensor network.",
    icon: Wifi,
  },
  "/analytics": {
    eyebrow: "ENVIRONMENTAL ANALYTICS",
    title: "Analytics",
    description:
      "Transform environmental telemetry and observations into trends, KPIs, comparisons and measurable impact.",
    icon: Activity,
  },
  "/reports": {
    eyebrow: "DECISION SUPPORT",
    title: "Reports & Intelligence",
    description:
      "Generate environmental, operational and impact reports from the SmartBlue intelligence layer.",
    icon: Activity,
  },
  "/settings": {
    eyebrow: "PLATFORM CONTROL",
    title: "SmartBlue Settings",
    description:
      "Configure users, organizations, intelligence preferences, devices and platform behaviour.",
    icon: Settings,
  },
};

export default function Workspace() {
  const { pathname } = useLocation();

  const config =
    workspaceConfig[pathname] ?? workspaceConfig["/gis"];

  const Icon = config.icon;

  return (
    <div className="smartblue-workspace">
      <div className="workspace-hero">
        <div className="workspace-icon">
          <Icon size={28} />
        </div>

        <span>{config.eyebrow}</span>

        <h1>{config.title}</h1>

        <p>{config.description}</p>

        <div className="workspace-ready">
          <span />
          Intelligence workspace initialized
        </div>
      </div>

      <section className="workspace-grid">
        <article>
          <span>DATA LAYER</span>
          <strong>Ready for integration</strong>
          <p>
            This workspace will consume the shared SmartBlue intelligence data
            layer rather than maintaining an isolated data source.
          </p>
        </article>

        <article>
          <span>AI ENGINE</span>
          <strong>Architecture ready</strong>
          <p>
            AI services can later process telemetry, observations, imagery,
            environmental trends and spatial information.
          </p>
        </article>

        <article>
          <span>GIS</span>
          <strong>Spatial intelligence ready</strong>
          <p>
            Assets and environmental events will eventually connect to the
            unified SmartBlue map.
          </p>
        </article>
      </section>

      <div className="workspace-next">
        <BrainCircuit size={20} />

        <div>
          <strong>Next intelligence layer</strong>
          <p>
            This workspace is intentionally connected to the platform
            architecture and will be developed from the shared data model.
          </p>
        </div>

        <ArrowRight size={20} />
      </div>
    </div>
  );
}
