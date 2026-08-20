export type IntelligenceStatus = "healthy" | "warning" | "critical" | "offline";

export interface IntelligenceMetric {
  id: string;
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  status: IntelligenceStatus;
  description: string;
}

export interface EnvironmentalAlert {
  id: string;
  title: string;
  location: string;
  source: string;
  severity: "critical" | "high" | "medium" | "low";
  timestamp: string;
  status: "active" | "monitoring" | "resolved";
}

export interface SensorNode {
  id: string;
  name: string;
  type:
    | "water"
    | "camera"
    | "waste"
    | "biodiversity"
    | "weather"
    | "environmental";
  location: string;
  status: IntelligenceStatus;
  lastReading: string;
  value?: string;
}

export interface AIInsight {
  id: string;
  title: string;
  summary: string;
  confidence: number;
  category:
    | "risk"
    | "prediction"
    | "anomaly"
    | "recommendation"
    | "observation";
  priority: "high" | "medium" | "low";
}
