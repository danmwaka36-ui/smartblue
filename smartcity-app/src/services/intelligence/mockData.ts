import type {
  AIInsight,
  EnvironmentalAlert,
  IntelligenceMetric,
  SensorNode,
} from "../../types/intelligence";

export const intelligenceMetrics: IntelligenceMetric[] = [
  {
    id: "ecosystem-health",
    label: "Ecosystem Health",
    value: "87%",
    change: "+4.2%",
    trend: "up",
    status: "healthy",
    description: "Overall environmental intelligence score",
  },
  {
    id: "active-alerts",
    label: "Active Alerts",
    value: 6,
    change: "2 high priority",
    trend: "neutral",
    status: "warning",
    description: "Environmental events requiring monitoring",
  },
  {
    id: "sensor-network",
    label: "Sensor Network",
    value: "24",
    change: "21 online",
    trend: "up",
    status: "healthy",
    description: "IoT and biodiversity monitoring nodes",
  },
  {
    id: "areas-monitored",
    label: "Areas Monitored",
    value: 12,
    change: "+3 this month",
    trend: "up",
    status: "healthy",
    description: "Active environmental monitoring zones",
  },
];

export const environmentalAlerts: EnvironmentalAlert[] = [
  {
    id: "alert-1",
    title: "Elevated drainage risk detected",
    location: "Urban drainage monitoring zone",
    source: "SmartDrain Intelligence",
    severity: "high",
    timestamp: "12 min ago",
    status: "active",
  },
  {
    id: "alert-2",
    title: "Waste capacity approaching threshold",
    location: "Coastal waste monitoring zone",
    source: "SmartBins Intelligence",
    severity: "medium",
    timestamp: "28 min ago",
    status: "monitoring",
  },
  {
    id: "alert-3",
    title: "Biodiversity observation requires review",
    location: "Coastal ecosystem monitoring area",
    source: "Blue Economy Intelligence",
    severity: "low",
    timestamp: "1 hr ago",
    status: "monitoring",
  },
];

export const sensorNodes: SensorNode[] = [
  {
    id: "sensor-1",
    name: "Drain Monitor 01",
    type: "water",
    location: "Urban drainage zone",
    status: "healthy",
    lastReading: "Live",
    value: "1.24 m",
  },
  {
    id: "sensor-2",
    name: "SmartBin Node 04",
    type: "waste",
    location: "Coastal monitoring zone",
    status: "warning",
    lastReading: "2 min ago",
    value: "82% full",
  },
  {
    id: "sensor-3",
    name: "Mangrove Vision 02",
    type: "camera",
    location: "Mangrove ecosystem",
    status: "healthy",
    lastReading: "Live",
    value: "Camera online",
  },
  {
    id: "sensor-4",
    name: "Biodiversity Node 03",
    type: "biodiversity",
    location: "Coastal habitat",
    status: "healthy",
    lastReading: "5 min ago",
    value: "Monitoring active",
  },
];

export const aiInsights: AIInsight[] = [
  {
    id: "ai-1",
    title: "Potential flood pressure increasing",
    summary:
      "Current environmental signals indicate increased drainage pressure in one monitored zone. Continued observation is recommended.",
    confidence: 91,
    category: "prediction",
    priority: "high",
  },
  {
    id: "ai-2",
    title: "Waste collection optimization opportunity",
    summary:
      "Collection routes can potentially be optimized by prioritizing high-capacity locations before scheduled collection windows.",
    confidence: 87,
    category: "recommendation",
    priority: "medium",
  },
  {
    id: "ai-3",
    title: "Ecosystem monitoring remains stable",
    summary:
      "Current biodiversity and environmental observations remain within the expected monitoring range.",
    confidence: 94,
    category: "observation",
    priority: "low",
  },
];
