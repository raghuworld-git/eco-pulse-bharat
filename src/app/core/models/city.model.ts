export type ConfidenceLevel = 'high' | 'medium' | 'low';
export type AlertType = 'danger' | 'warning' | 'success';

// Base interface for all metrics to satisfy the "Dumb Component" pattern
export interface BaseMetric {
  value: number;
  label: string;
  color: string;
  confidence: ConfidenceLevel;
  sensorInfo: string;
  realWorld: string;
}

export interface AirMetric extends BaseMetric {
  pm25: number;
}
export interface WaterMetric extends BaseMetric {}
export interface ClimateMetric extends BaseMetric {}
export interface UvMetric extends BaseMetric {}

// Union type for our dumb MetricCard component
export type MetricData = AirMetric | WaterMetric | ClimateMetric | UvMetric;

export interface CityAlert {
  type: AlertType;
  title: string;
  text: string;
}

export interface CityTrends {
  air: { yesterday: number; lastWeek: number; tomorrow: number };
  water: { lastMonth: number; lastYear: number; forecast: number };
  weather: { today: string; tomorrow: string; dayAfter: string };
  uv: { '9am': number; '12pm': number; '3pm': number };
}

export interface CityData {
  id: string;
  name: string;
  air: AirMetric;
  state: string;
  water: WaterMetric;
  climate: ClimateMetric;
  uv: UvMetric;
  alert: CityAlert;
  tldr: string;
  trends: CityTrends;
}
