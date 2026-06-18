# TrendPulse Enterprise Social Intelligence & Forecasting

TrendPulse is a social intelligence and trend forecasting platform that continuously monitors discussions across social media, creator marketplaces, community boards (Reddit, X), Pinterest, YouTube, lifestyle networks, and news syndications to extract emerging trending topics.

## Core Features & Machine Learning Models

1. **Natural Language Processing (spaCy)**: Performs word tokenization, lemmatization, stopword cleaning, and isolates high-relevance named entities (Products, Brands, Locations).
2. **Cluster Modelling (HDBSCAN & BERTopic)**: Calculates high-density discussion groupings via sentence embeddings to discover nearby thematic clusters automatically.
3. **Prophet Time-Series Projections**: Evaluates historical mention trends over a 14-day trailing period to predict growth boundaries for 7-day, 30-day, and 90-day projection curves complete with upper/lower bounds.
4. **Proprietary TrendScore (0-100)**: Assesses statistical velocity, cumulative volume size, neural growth momentum, and confidence boundaries into a unified relevance rate.

## Repository Layout
```
/
├── index.html                   # Render entry point
├── metadata.json                # Project description & flags
├── package.json                 # Node modules declaration
├── requirements.txt             # Python requirements list
├── src/
│   ├── App.tsx                  # Tab layouts state manager
│   ├── main.tsx                 # Base DOM mounter
│   ├── index.css                # Custom fonts index
│   ├── types.ts                 # TypeScript type interfaces
│   ├── data.ts                  # Static trend database records
│   └── components/
│       ├── LandingView.tsx      # Enterprise marketing landing page
│       ├── DashboardView.tsx    # Telemetry dashboards with SVG tracking curves
│       ├── ExplorerView.tsx     # Multi-filter search list and details expansion
│       ├── PlatformInsightsView.tsx # Multi-channel telemetry dashboard
│       ├── ForecastCenterView.tsx # Parameterized curve forecasting simulator
│       ├── ReportsCenterView.tsx # Text summaries & CSV logs generator
│       ├── SettingsView.tsx     # MLOps scratch depth config 
│       └── ArchitectureCenterView.tsx # Flowcharts, SQL scripts & FastAPI swaggers
```

## System Architecture

```
                 [ Pinterest ]  [ Instagram ]  [ X (Twitter) ]  [ Reddit ]
                       │             │                │             │
                       ▼             ▼                ▼             ▼
                  ┌─────────────────────────────────────────────────────┐
                  │          Scraper Ingestion & Queue Cron Job         │
                  └──────────────────────────┬──────────────────────────┘
                                             │
                                             ▼
                               ┌───────────────────────────┐
                               │     raw_social_feeds      │  (PostgreSQL JSONB)
                               └─────────────┬─────────────┘
                                             │
                                             ▼
                               ┌───────────────────────────┐
                               │    spaCy Natural Language │  (Entity parser)
                               └─────────────┬─────────────┘
                                             │
                                             ▼
                               ┌───────────────────────────┐
                               │   Transformers Embedder   │  (distilbert embedding)
                               └─────────────┬─────────────┘
                                             │
                                             ▼
                               ┌───────────────────────────┐
                               │     HDBSCAN Clustering    │  (BERTopic Theme Mapper)
                               └─────────────┬─────────────┘
                                             │
                                             ▼
                               ┌───────────────────────────┐
                               │ Prophet Forecasting Model │  (Time-Series Solver)
                               └─────────────┬─────────────┘
                                             │
                                             ▼
                               ┌───────────────────────────┐
                               │      trend_forecasts      │  (Durable cached SQL tables)
                               └─────────────┬─────────────┘
                                             │
                                             ▼
                               ┌───────────────────────────┐
                               │    FastAPI Web Router     │  (REST API Service)
                               └─────────────┬─────────────┘
                                             │
                                             ▼
                               ┌───────────────────────────┐
                               │       Streamlit / UI      │  (Analyst Dashboard Console)
                               └───────────────────────────┘
```

## Setup & Deployment Guide

### Local Node GUI (Development Platform)
1. Install base node requirements:
   ```bash
   npm install
   ```
2. Trigger dev server:
   ```bash
   npm run dev
   ```

### Production Python Container (Kubernetes / Render)
We recommend serving the FastAPI modeling core under Docker deployment matrices:

1. Build backend images:
   ```bash
   docker build -t trendpulse-engine:latest .
   ```
2. Trigger the container orchestration:
   ```bash
   docker run -d -p 8000:8000 --env-file .env trendpulse-engine:latest
   ```

Refer to `requirements.txt` for specific Python wheel configurations.
/src/components/ArchitectureCenterView.tsx contains copyable DDL migrations scripts and schemas!
