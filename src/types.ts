export type PlatformType = 'instagram' | 'pinterest' | 'x' | 'reddit' | 'youtube' | 'news';

export type CategoryType = 'AI & Tech' | 'Lifestyle' | 'Design & Creative' | 'Business & Finance' | 'Entertainment' | 'Health & Science';

export type SentimentType = 'positive' | 'neutral' | 'negative';

export interface TrendDataPoint {
  date: string;
  mentions: number;
  sentimentScore: number; // -1 to 1
}

export interface MLPipelineStatus {
  name: string;
  lastRun: string;
  status: 'idle' | 'running' | 'success' | 'failed';
  metrics: { [key: string]: string | number };
  logs: string[];
}

export interface TrendForecast {
  daysAhead: number;
  predictedMentions: number;
  lowerBound: number;
  upperBound: number;
}

export interface TrendItem {
  id: string;
  title: string;
  tagline: string;
  keywords: string[];
  category: CategoryType;
  platforms: PlatformType[];
  volume: number;          // total mentions
  growthRate: number;      // e.g. 145 for +145%
  velocity: number;        // scale 0-100
  acceleration: number;    // scale 0-100
  momentum: number;        // scale 0-100
  sentiment: SentimentType;
  sentimentRatio: {
    positive: number;
    neutral: number;
    negative: number;
  };
  trendScore: number;     // calculated proprietary score 0-100
  earlySignalSource: string;
  timeSeriesData: TrendDataPoint[];
  forecastData: TrendForecast[];
  clusterName: string;
  relatedCreators: string[];
  viralFormat: string;
  description: string;
  confidenceInterval: number; // percentage
}

export interface SystemMetric {
  cpuUsage: number;
  memoryUsage: number;
  apiLatency: number;
  dbPoolConnections: number;
}

export interface DatabaseSchemaTable {
  name: string;
  description: string;
  columns: {
    name: string;
    type: string;
    constraints?: string;
    description: string;
  }[];
}

export interface FastAPIEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  summary: string;
  requestBody?: string;
  responseBody: string;
}
