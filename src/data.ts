import { TrendItem, DatabaseSchemaTable, FastAPIEndpoint, MLPipelineStatus, CategoryType, PlatformType } from './types';

// Let's generate nice dates for the past 14 days and upcoming 7 days
const generateHistoricalDates = (len: number) => {
  const dates = [];
  const now = new Date();
  for (let i = len - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
};

const generateFutureDates = (len: number) => {
  const dates = [];
  const now = new Date();
  for (let i = 1; i <= len; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
};

const histDates = generateHistoricalDates(14);
const futDates = generateFutureDates(7);

export const TREND_DATABASE: TrendItem[] = [
  {
    id: 'trend-01',
    title: 'AI Video Generation Models',
    tagline: 'High-fidelity cinematic tools transforming video production',
    keywords: ['Veo', 'Kling', 'Runway Gen-3', 'Sora', 'Seedance', 'Luma Dream Machine'],
    category: 'AI & Tech',
    platforms: ['instagram', 'x', 'youtube', 'news', 'reddit'],
    volume: 52400,
    growthRate: 185,
    velocity: 94,
    acceleration: 88,
    momentum: 91,
    sentiment: 'positive',
    sentimentRatio: { positive: 72, neutral: 20, negative: 8 },
    trendScore: 92,
    earlySignalSource: 'Hacker News & X research papers',
    description: 'Generative AI is shifting rapidly from static images to photorealistic high-framerate cinematic video clips. Tool releases like Google Veo and Kling AI have democratization of high-end computational film-making.',
    clusterName: 'Generative Creative Pipelines',
    relatedCreators: ['@mreflow', '@diffusion_art', '@kling_world', '@ai_directors'],
    viralFormat: 'Reels side-by-side split screen showcasing generative vs real clips',
    confidenceInterval: 94,
    timeSeriesData: histDates.map((date, i) => {
      const idxFactor = Math.pow(i, 1.25);
      return {
        date,
        mentions: Math.floor(1200 + idxFactor * 250 + Math.sin(i) * 300),
        sentimentScore: 0.5 + (i * 0.02)
      };
    }),
    forecastData: [
      { daysAhead: 1, predictedMentions: 5600, lowerBound: 5200, upperBound: 6000 },
      { daysAhead: 2, predictedMentions: 6100, lowerBound: 5650, upperBound: 6555 },
      { daysAhead: 3, predictedMentions: 6700, lowerBound: 6100, upperBound: 7300 },
      { daysAhead: 7, predictedMentions: 8900, lowerBound: 7700, upperBound: 10100 },
      { daysAhead: 30, predictedMentions: 16500, lowerBound: 13200, upperBound: 19800 },
      { daysAhead: 90, predictedMentions: 34000, lowerBound: 25000, upperBound: 43000 }
    ]
  },
  {
    id: 'trend-02',
    title: 'Neo-Brutalist Steel & Chrome',
    tagline: 'Raw concrete, metallic minimalism and industrial furniture trend',
    keywords: ['modular chrome', 'architectural steel', 'brutalist table', 'raw construction', 'metallics'],
    category: 'Design & Creative',
    platforms: ['instagram', 'pinterest'],
    volume: 24300,
    growthRate: 134,
    velocity: 82,
    acceleration: 74,
    momentum: 79,
    sentiment: 'neutral',
    sentimentRatio: { positive: 45, neutral: 48, negative: 7 },
    trendScore: 81,
    earlySignalSource: 'Architectural Digest UK & Milan Design Week discussions',
    description: 'A structural departure from warm organic modernism, bringing sharp industrial steel plates, raw concrete blocks, and polished chrome structures into residential spaces.',
    clusterName: 'Post-Minimalist Interior Spaces',
    relatedCreators: ['@brutalist_spaces', '@studio_chrome', '@milan_curator'],
    viralFormat: 'Sleek Instagram carousels with sharp ambient shadows and extreme flat designs',
    confidenceInterval: 89,
    timeSeriesData: histDates.map((date, i) => {
      return {
        date,
        mentions: Math.floor(500 + i * 110 + Math.cos(i) * 120),
        sentimentScore: 0.1 + (i * 0.01)
      };
    }),
    forecastData: [
      { daysAhead: 1, predictedMentions: 2200, lowerBound: 2000, upperBound: 2400 },
      { daysAhead: 2, predictedMentions: 2410, lowerBound: 2150, upperBound: 2670 },
      { daysAhead: 3, predictedMentions: 2650, lowerBound: 2300, upperBound: 3000 },
      { daysAhead: 7, predictedMentions: 3400, lowerBound: 2800, upperBound: 4000 },
      { daysAhead: 30, predictedMentions: 7100, lowerBound: 5400, upperBound: 8800 },
      { daysAhead: 90, predictedMentions: 12200, lowerBound: 8900, upperBound: 15500 }
    ]
  },
  {
    id: 'trend-03',
    title: 'Rust-Based Modular Toolchaining',
    tagline: 'Extremely fast compiler, formatting and linting tools written in Rust',
    keywords: ['rust linter', 'biome compiler', 'oxc', 'rust web tooling', 'swc', 'rsbuild'],
    category: 'AI & Tech',
    platforms: ['x', 'reddit', 'news'],
    volume: 18200,
    growthRate: 155,
    velocity: 86,
    acceleration: 85,
    momentum: 85,
    sentiment: 'positive',
    sentimentRatio: { positive: 68, neutral: 28, negative: 4 },
    trendScore: 89,
    earlySignalSource: 'TC39 meeting proposals & GitHub package commits',
    description: 'Developers are replacing heavy V8 node-based JS packages with Rust-native compilations (Biome, Oxc, Rolldown) to cut deployment building times by up to 90%.',
    clusterName: 'Low-Latency Developer Environments',
    relatedCreators: ['@rust_engineers', '@indie_builds', '@web_compilers'],
    viralFormat: 'Benchmarks terminal capture showing compiler speeds side-by-side',
    confidenceInterval: 92,
    timeSeriesData: histDates.map((date, i) => {
      return {
        date,
        mentions: Math.floor(400 + i * i * 6 + Math.cos(i * 2) * 80),
        sentimentScore: 0.4 + (i * 0.015)
      };
    }),
    forecastData: [
      { daysAhead: 1, predictedMentions: 1650, lowerBound: 1500, upperBound: 1800 },
      { daysAhead: 2, predictedMentions: 1800, lowerBound: 1620, upperBound: 1980 },
      { daysAhead: 3, predictedMentions: 1990, lowerBound: 1750, upperBound: 2230 },
      { daysAhead: 7, predictedMentions: 2600, lowerBound: 2200, upperBound: 3000 },
      { daysAhead: 30, predictedMentions: 5400, lowerBound: 4100, upperBound: 6700 },
      { daysAhead: 90, predictedMentions: 11000, lowerBound: 7900, upperBound: 14100 }
    ]
  },
  {
    id: 'trend-04',
    title: 'Lion’s Mane & Adaptogen Drinks',
    tagline: 'Brain health coffee alternatives and mental focus supplements',
    keywords: ['lions mane', 'mushroom powder', 'adaptogens wellness', 'reishi focus', 'cordyceps elixir'],
    category: 'Health & Science',
    platforms: ['instagram', 'pinterest', 'reddit', 'youtube'],
    volume: 38400,
    growthRate: 96,
    velocity: 75,
    acceleration: 68,
    momentum: 72,
    sentiment: 'positive',
    sentimentRatio: { positive: 58, neutral: 35, negative: 7 },
    trendScore: 78,
    earlySignalSource: 'Biohacking subreddits and organic superfood launches',
    description: 'Functional ingredients derived from mushrooms have entered mainstream beverages, targeting consumers seeking cognitive benefits and sustainable energy without high caffeine crashes.',
    clusterName: 'Functional Longevity and Nootropics',
    relatedCreators: ['@wellness_chemist', '@adapt_diet', '@biohack_lisa'],
    viralFormat: 'Aesthetic kitchen preparation clips with soft ambient Lofi music',
    confidenceInterval: 87,
    timeSeriesData: histDates.map((date, i) => {
      return {
        date,
        mentions: Math.floor(1100 + i * 160 + Math.sin(i * 1.5) * 150),
        sentimentScore: 0.3 + (Math.sin(i) * 0.05)
      };
    }),
    forecastData: [
      { daysAhead: 1, predictedMentions: 3400, lowerBound: 3100, upperBound: 3700 },
      { daysAhead: 2, predictedMentions: 3650, lowerBound: 3300, upperBound: 4000 },
      { daysAhead: 3, predictedMentions: 3950, lowerBound: 3500, upperBound: 4400 },
      { daysAhead: 7, predictedMentions: 4800, lowerBound: 4100, upperBound: 5500 },
      { daysAhead: 30, predictedMentions: 8200, lowerBound: 6600, upperBound: 9800 },
      { daysAhead: 90, predictedMentions: 14500, lowerBound: 11000, upperBound: 18000 }
    ]
  },
  {
    id: 'trend-05',
    title: 'Zero-Waste Mycelium Eco-Packaging',
    tagline: 'Fungi-grown organic packaging materials replacing styrofoam',
    keywords: ['mycelium packaging', 'biodegradable boxes', 'fungi foam', 'zero-waste shipping', 'bio-design'],
    category: 'Lifestyle',
    platforms: ['news', 'reddit', 'pinterest'],
    volume: 14700,
    growthRate: 112,
    velocity: 70,
    acceleration: 78,
    momentum: 73,
    sentiment: 'positive',
    sentimentRatio: { positive: 81, neutral: 16, negative: 3 },
    trendScore: 82,
    earlySignalSource: 'Patents reviews & Material design labs announcements',
    description: 'Fungi fibers are cultivated in organic waste shapes to create high-durability, packaging cases that decompose naturally in ordinary compost bins within 45 days.',
    clusterName: 'Circular Biomaterial Infrastructure',
    relatedCreators: ['@green_futurist', '@myco_tech', '@circular_pack'],
    viralFormat: 'Decomposition time-lapses and simple stress-testing drops on concrete',
    confidenceInterval: 91,
    timeSeriesData: histDates.map((date, i) => {
      return {
        date,
        mentions: Math.floor(300 + i * 75 + Math.sin(i * 3) * 60),
        sentimentScore: 0.5 + (i * 0.015)
      };
    }),
    forecastData: [
      { daysAhead: 1, predictedMentions: 1400, lowerBound: 1250, upperBound: 1550 },
      { daysAhead: 2, predictedMentions: 1550, lowerBound: 1380, upperBound: 1720 },
      { daysAhead: 3, predictedMentions: 1720, lowerBound: 1500, upperBound: 1940 },
      { daysAhead: 7, predictedMentions: 2200, lowerBound: 1850, upperBound: 2550 },
      { daysAhead: 30, predictedMentions: 4800, lowerBound: 3800, upperBound: 5800 },
      { daysAhead: 90, predictedMentions: 9500, lowerBound: 7200, upperBound: 11800 }
    ]
  },
  {
    id: 'trend-06',
    title: 'Hyper-Personalized Open Startups',
    tagline: 'Building SaaS publicly with extreme transparency metric APIs',
    keywords: ['open startup', 'build in public', 'stripe telemetry', 'micro saas dashboard', 'indie hacking'],
    category: 'Business & Finance',
    platforms: ['x', 'news', 'reddit'],
    volume: 19100,
    growthRate: 74,
    velocity: 68,
    acceleration: 62,
    momentum: 65,
    sentiment: 'positive',
    sentimentRatio: { positive: 65, neutral: 30, negative: 5 },
    trendScore: 72,
    earlySignalSource: 'GitHub sponsor growth & Stripe developer roundtables',
    description: 'Entrepreneurs publish real-time server costs, visitor numbers, subscription churns, and earnings directly to transparent dashboards, attracting brand trust and passionate customer bases.',
    clusterName: 'Socialized Crowdfunded Capitalism',
    relatedCreators: ['@indie_hacker_insights', '@saas_architect', '@open_stripe_builder'],
    viralFormat: 'Interactive milestone charts and detailed profit-loss logs screenshots on X',
    confidenceInterval: 85,
    timeSeriesData: histDates.map((date, i) => {
      return {
        date,
        mentions: Math.floor(600 + i * 85 + Math.sin(i) * 80),
        sentimentScore: 0.3 + (i * 0.01)
      };
    }),
    forecastData: [
      { daysAhead: 1, predictedMentions: 1700, lowerBound: 1550, upperBound: 1850 },
      { daysAhead: 2, predictedMentions: 1820, lowerBound: 1650, upperBound: 1990 },
      { daysAhead: 3, predictedMentions: 1950, lowerBound: 1750, upperBound: 2150 },
      { daysAhead: 7, predictedMentions: 2400, lowerBound: 2100, upperBound: 2700 },
      { daysAhead: 30, predictedMentions: 4100, lowerBound: 3300, upperBound: 4900 },
      { daysAhead: 90, predictedMentions: 7800, lowerBound: 5900, upperBound: 9700 }
    ]
  }
];

// Pipelines Setup (Data collection, NLP, Forecast, Reports)
export const AUTOMATION_PIPELINES: MLPipelineStatus[] = [
  {
    name: 'Social Media Raw Ingestion Pipeline',
    lastRun: '2 hours ago',
    status: 'success',
    metrics: { 'Ingested Records': 142500, 'Duplicates Skipped': 22405, 'Failures Ratio': '0.04%' },
    logs: [
      '[INFO] Initializing ingestion thread pool for Pinterest & Reddit APIs...',
      '[DEBUG] Parsed 44,500 Reddit posts in subreddits: r/technology, r/wellness, r/interiors.',
      '[DEBUG] Pinterest Trends scraping successfully cached 18,200 asset urls.',
      '[INFO] Ingestion finalized containing 120,095 high-signal objects.',
      '[SUCCESS] Ingested raw batch pipeline successfully executed.'
    ]
  },
  {
    name: 'spaCy NLP Processing Core',
    lastRun: '1 hour ago',
    status: 'success',
    metrics: { 'Tokenized Words': 4892400, 'Named Entities Extracted': 34290, 'Average Time': '124.5s' },
    logs: [
      '[INFO] Initializing NLP processing core with spaCy engine...',
      '[DEBUG] Loading pipeline model en_core_web_sm matching tag late-2026...',
      '[DEBUG] Running lemmatization thread pool over parsed tokens.',
      '[DEBUG] Extracted 34,290 Named Entities across tech, design and lifestyle.',
      '[SUCCESS] NLP lemmatization and token identification successfully saved into Postgres.'
    ]
  },
  {
    name: 'BERTopic Modeler & Clustering Core',
    lastRun: '55 minutes ago',
    status: 'success',
    metrics: { 'Computed Clusters': 8, 'HDBSCAN Mini-Clusters': 41, 'Accuracy Score': 0.91 },
    logs: [
      '[INFO] Commencing HDBSCAN & KMeans cluster fitting over 120k parsed vectors.',
      '[DEBUG] Running Transformer embedder models distilbert-base-nli-mean-tokens...',
      '[DEBUG] Calculated 8 high-density clusters showing distinct velocity acceleration.',
      '[DEBUG] New cluster registered: "Circular Biomaterial Infrastructure".',
      '[SUCCESS] Trend cluster grouping maps recalculated.'
    ]
  },
  {
    name: 'Prophet Time-Series Forecasting',
    lastRun: '30 minutes ago',
    status: 'success',
    metrics: { 'Trends Modelled': 45, 'Average MAPE Error': '2.44%', 'Confidence Level': '95%' },
    logs: [
      '[INFO] Extracting chronological time-series points per active trend...',
      '[DEBUG] Executing Facebook Prophet solver using additive trend vectors...',
      '[DEBUG] Standardizing confidence bounds bounds_sigma=1.96 indexer.',
      '[DEBUG] Fitted models generated forecasts for 7 days, 30 days, and 90 days intervals.',
      '[SUCCESS] Prophet parameters successfully stored into forecasted_trends table.'
    ]
  }
];

// System Metrics
export const DATABASE_TABLES: DatabaseSchemaTable[] = [
  {
    name: 'raw_social_feeds',
    description: 'Stores raw, unprocessed text entries, engagement counts, and media hashes ingested from social APIs.',
    columns: [
      { name: 'feed_id', type: 'UUID', constraints: 'PRIMARY KEY, DEFAULT gen_random_uuid()', description: 'Unique identifier for the record' },
      { name: 'platform', type: 'VARCHAR(24)', constraints: 'NOT NULL', description: 'Origin: "instagram", "pinterest", "reddit", etc.' },
      { name: 'raw_text', type: 'TEXT', constraints: 'NOT NULL', description: 'Raw textual payload' },
      { name: 'engagement_score', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Calculated from likes, retweets, saves, votes' },
      { name: 'ingested_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'UTC Timestamp when database inserted' }
    ]
  },
  {
    name: 'nlp_extracted_tokens',
    description: 'Caches structural tokens, lemmatized nouns, and identified named entities generated by spaCy NLP parser.',
    columns: [
      { name: 'token_id', type: 'BIGSERIAL', constraints: 'PRIMARY KEY', description: 'In-sequence primary tracker' },
      { name: 'feed_id', type: 'UUID', constraints: 'REFERENCES raw_social_feeds(feed_id)', description: 'Foreign key to source payload' },
      { name: 'lemmatized_keywords', type: 'TEXT[]', constraints: 'NOT NULL', description: 'Cleaned, stopword-filtered keyword array' },
      { name: 'named_entities', type: 'JSONB', constraints: 'NOT NULL', description: 'Identified entities (ORG, PRODUCT, GPE, etc.)' },
      { name: 'processed_duration', type: 'INTEGER', description: 'Ms elapsed inside raw spaCy thread pipeline' }
    ]
  },
  {
    name: 'trend_forecasts',
    description: 'Chronicles calculated historical score indexes, 7-30-90 days forecast predictions and upper/lower bounds calculated using Prophet/XGBoost models.',
    columns: [
      { name: 'trend_id', type: 'VARCHAR(48)', constraints: 'PRIMARY KEY', description: 'Machine-formed slug of detected trend' },
      { name: 'title', type: 'VARCHAR(128)', constraints: 'NOT NULL', description: 'Human interface display name' },
      { name: 'current_score', type: 'INTEGER', constraints: 'CHECK(current_score BETWEEN 0 AND 100)', description: 'TrendScore calculated rating' },
      { name: 'time_series', type: 'JSONB[]', constraints: 'NOT NULL', description: 'Historical data points array' },
      { name: 'prophet_predictions', type: 'JSONB', constraints: 'NOT NULL', description: 'Mathematical predictions objects array' },
      { name: 'updated_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'Last prediction recalculation time' }
    ]
  }
];

export const FAST_API_ENDPOINTS: FastAPIEndpoint[] = [
  {
    method: 'GET',
    path: '/api/v1/trends',
    summary: 'Retrieve detected trends with pagination and filtering by category, platform or minimum TrendScore.',
    responseBody: `{
  "status": "success",
  "count": 6,
  "data": [
    {
      "id": "trend-01",
      "title": "AI Video Generation Models",
      "category": "AI & Tech",
      "trend_score": 92,
      "growth_rate_pct": 185
    }
  ]
}`
  },
  {
    method: 'GET',
    path: '/api/v1/trends/{trend_id}/forecast',
    summary: 'Request advanced predictions parameters for a specific trend containing upper/lower bounds.',
    responseBody: `{
  "trend_id": "trend-01",
  "model_type": "prophet-additive",
  "rmse_validation": 145.21,
  "forecast": [
    { "days_ahead": 7, "predicted_mentions": 8900, "lower": 7700, "upper": 10100 },
    { "days_ahead": 30, "predicted_mentions": 16500, "lower": 13200, "upper": 19800 }
  ]
}`
  },
  {
    method: 'POST',
    path: '/api/v1/pipelines/ingest',
    summary: 'On-demand trigger for scraping pipelines and caching new feed entries.',
    requestBody: `{
  "platforms": ["reddit", "pinterest"],
  "depth_count": 5000,
  "bypass_cache": true
}`,
    responseBody: `{
  "task_sn": "task_ingest_6201b1",
  "triggered_at": "2026-06-18T07:26:00Z",
  "estimated_duration_sec": 45,
  "queue_priority": "high"
}`
  }
];

export const PYTHON_PYDANTIC_CODE = `from pydantic import BaseModel, Field, conint
from typing import List, Dict, Optional, Literal
from datetime import datetime

class IngestRequestSchema(BaseModel):
    platforms: List[Literal["instagram", "pinterest", "x", "reddit", "youtube", "news"]] = Field(
        ..., description="Platforms to scrape for core trends ingestion pipeline"
    )
    depth_count: int = Field(default=5000, ge=1000, le=50000)
    bypass_cache: bool = True

class TrendDetailsPoint(BaseModel):
    date: str
    mentions: int
    sentiment_score: float = Field(..., ge=-1.0, le=1.0)

class ForecastPrediction(BaseModel):
    days_ahead: int
    predicted_mentions: float
    lower_bound: float
    upper_bound: float

class TrendIntelligenceResponse(BaseModel):
    id: str
    title: str
    category: str
    keywords: List[str]
    volume: int
    growth_rate: float
    trend_score: conint(ge=0, le=100)
    sentiment: str
    confidence_interval: float
    time_series: List[TrendDetailsPoint]
    forecast: List[ForecastPrediction]
    updated_at: datetime = Field(default_factory=datetime.utcnow)
`;

export const DOCKER_DEPLOY_CODE = `FROM python:3.11-slim

WORKDIR /app

# Install system utilities including gcc for compilations
RUN apt-get update && apt-get install -y --no-install-recommends \\
    build-essential \\
    libpq-dev \\
    curl \\
    && rm -rf /var/lib/apt/lists/*

# Copy packaging configuration and requirements file
COPY requirements.txt .

# Install packaging requirements including spaCy modules
RUN pip install --no-cache-dir -r requirements.txt
RUN python -m spacy download en_core_web_sm

# Transmit main assets
COPY . .

# Expose internal FastAPI web host
EXPOSE 8000

ENV PORT=8000
ENV NODE_ENV=production

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
`;

export const FORECAST_MODELS_COMPARE = [
  { name: 'Prophet (Additive)', accuracy: '95.6%', memory: 'Lightweight', training: 'Fast (< 5s)', fit: 'Captures Weekly/Yearly Seasonality brilliantly' },
  { name: 'XGBoostRegressor', accuracy: '92.4%', memory: 'Medium', training: 'Moderate (~15s)', fit: 'Perfect for non-linear lag-based patterns' },
  { name: 'LSTM RNN (TensorFlow)', accuracy: '91.8%', memory: 'Heavy (Requires GPU)', training: 'Slow (~3 mins)', fit: 'Great for deep sequences but prone to overfitting on low data volumes' }
];

export const MLFLOW_METRICS_DUMMY = [
  { runId: 'run_6a82fb', model: 'Prophet', date: '2026-06-18 06:10', parameters: 'seasonality_mode=additive, changepoint_prior=0.05', rmse: 122.4, mae: 94.2, status: 'Logged' },
  { runId: 'run_5c91ff', model: 'XGBoost', date: '2026-06-18 05:45', parameters: 'max_depth=6, n_estimators=300, lr=0.08', rmse: 141.2, mae: 108.5, status: 'Logged' },
  { runId: 'run_92d771', model: 'LSTM', date: '2026-06-17 12:20', parameters: 'epochs=50, batch_size=32, hidden_dim=64', rmse: 154.6, mae: 119.1, status: 'Staged' }
];
