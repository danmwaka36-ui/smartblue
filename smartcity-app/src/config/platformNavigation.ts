import {
  BarChart3,
  BellRing,
  BrainCircuit,
  FileText,
  Gauge,
  Leaf,
  Map,
  Recycle,
  Settings,
  Waves,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface PlatformNavigationItem {
  label: string;
  description: string;
  path: string;
  icon: LucideIcon;
  section: "core" | "intelligence" | "monitoring" | "data" | "platform";
}

export const platformNavigation: PlatformNavigationItem[] = [
  {
    label: "Command Center",
    description: "Unified environmental situation",
    path: "/dashboard",
    icon: Gauge,
    section: "core",
  },

  {
    label: "Live GIS",
    description: "Spatial environmental intelligence",
    path: "/gis",
    icon: Map,
    section: "intelligence",
  },
  {
    label: "AI Intelligence",
    description: "Predictions, anomalies and recommendations",
    path: "/ai",
    icon: BrainCircuit,
    section: "intelligence",
  },
  {
    label: "Alerts & Early Warning",
    description: "Environmental risks and events",
    path: "/alerts",
    icon: BellRing,
    section: "intelligence",
  },

  {
    label: "SmartDrain",
    description: "Flood and drainage intelligence",
    path: "/smartdrain",
    icon: Waves,
    section: "monitoring",
  },
  {
    label: "SmartBins",
    description: "Waste and collection intelligence",
    path: "/smartbins",
    icon: Recycle,
    section: "monitoring",
  },
  {
    label: "Biodiversity",
    description: "Species and ecosystem intelligence",
    path: "/biodiversity",
    icon: Leaf,
    section: "monitoring",
  },
  {
    label: "Blue Economy",
    description: "Coastal and marine intelligence",
    path: "/blue-economy",
    icon: Waves,
    section: "monitoring",
  },

  {
    label: "IoT & Sensors",
    description: "Devices and telemetry",
    path: "/devices",
    icon: Wifi,
    section: "data",
  },
  {
    label: "Analytics",
    description: "Environmental trends and KPIs",
    path: "/analytics",
    icon: BarChart3,
    section: "data",
  },
  {
    label: "Reports",
    description: "Decision and impact reporting",
    path: "/reports",
    icon: FileText,
    section: "data",
  },

  {
    label: "Settings",
    description: "Platform configuration",
    path: "/settings",
    icon: Settings,
    section: "platform",
  },
];
