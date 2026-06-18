import React from 'react';
import { TrendingUp, BarChart3, Radio, Database, Shield, Zap, Cpu, Network, ArrowRight } from 'lucide-react';
import { PlatformType, CategoryType } from '../types';

interface LandingViewProps {
  onEnterApp: () => void;
}

export default function LandingView({ onEnterApp }: LandingViewProps) {
  return (
    <div className="bg-[#091413] text-[#F5F7F6] min-h-screen selection:bg-[#B0E4CC] selection:text-[#091413] font-sans" id="landing-container">
      {/* Navigation */}
      <header className="border-b border-[#285A48]/30 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto" id="landing-header">
        <div className="flex items-center gap-3" id="landing-logo">
          <div className="bg-[#285A48] text-[#B0E4CC] font-display font-bold px-3 py-1 text-lg border border-[#B0E4CC]/20 rounded-sm">
            T
          </div>
          <span className="font-display font-medium text-xl tracking-tight text-[#F5F7F6]">Trend<span className="text-[#B0E4CC]">Pulse</span></span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6 text-sm text-[#A7C3B7]" id="landing-nav">
          <a href="#features" className="hover:text-[#B0E4CC] transition-colors">Features</a>
          <a href="#workflow" className="hover:text-[#B0E4CC] transition-colors">Workflow</a>
          <a href="#coverage" className="hover:text-[#B0E4CC] transition-colors">Platform Coverage</a>
          <a href="#tech" className="hover:text-[#B0E4CC] transition-colors">Tech Stack</a>
        </nav>

        <button 
          onClick={onEnterApp}
          className="bg-[#285A48] hover:bg-[#408A71] text-[#F5F7F6] font-display font-medium text-sm px-4 py-2 border border-[#B0E4CC]/30 rounded-sm transition-all"
          id="btn-launch-terminal"
        >
          Launch Enterprise Terminal
        </button>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-20 max-w-7xl mx-auto text-center md:text-left grid grid-cols-1 md:grid-cols-12 gap-12 items-center" id="hero-section">
        <div className="md:col-span-7 flex flex-col justify-center" id="hero-text-block">
          <div className="inline-flex items-center gap-2 bg-[#285A48]/30 border border-[#408A71]/50 px-3 py-1 rounded-full text-xs text-[#B0E4CC] mb-6 w-fit mx-auto md:mx-0">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Social Intelligence & Sentiment Core</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
            Discover What The Internet Will <span className="text-[#B0E4CC] underline decoration-[#285A48] decoration-4 underline-offset-8">Care About Next</span>.
          </h1>
          <p className="text-lg text-[#A7C3B7] mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed font-sans">
            TrendPulse is a social intelligence and trend forecasting platform. We continuously monitor and ingest discussions across social networks, creator communities, and news outlets to extract high-velocity topics before they break into mainstream.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              onClick={onEnterApp}
              className="bg-[#B0E4CC] hover:bg-[#F5F7F6] text-[#091413] font-display font-bold px-6 py-3.5 rounded-sm flex items-center justify-center gap-2 text-base transition-all group shadow-md"
              id="hero-cta-launch"
            >
              Access Trend Intelligence Terminal
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#workflow"
              className="border border-[#408A71] hover:bg-[#285A48]/20 text-[#A7C3B7] hover:text-[#F5F7F6] font-display font-medium px-6 py-3.5 rounded-sm flex items-center justify-center transition-all bg-[#091413]/50"
              id="hero-cta-demo"
            >
              Explore Ingest Pipelines
            </a>
          </div>
        </div>

        {/* Live Mock Stats Grid */}
        <div className="md:col-span-5 bg-[#122420] border-2 border-[#285A48] p-6 rounded-sm shadow-2xl relative font-mono text-xs text-[#A7C3B7]" id="hero-terminal-mockup">
          <div className="flex items-center justify-between border-b border-[#285A48] pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-full inline-block"></span>
              <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full inline-block"></span>
              <span className="w-2.5 h-2.5 bg-[#B0E4CC] rounded-full inline-block"></span>
            </div>
            <div className="text-[10px] text-[#408A71]">CLUSTER_MONITOR_ACTIVE</div>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[#F5F7F6] mb-1">
                <span>[TOPIC: AI Video Models]</span>
                <span className="text-[#B0E4CC]">+185%</span>
              </div>
              <div className="w-full bg-[#091413] h-3.5 border border-[#285A48] rounded-sm overflow-hidden p-[2px]">
                <div className="bg-[#B0E4CC] h-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[#F5F7F6] mb-1">
                <span>[TOPIC: Neo-Brutalist Steel]</span>
                <span className="text-[#B0E4CC]">+134%</span>
              </div>
              <div className="w-full bg-[#091413] h-3.5 border border-[#285A48] rounded-sm overflow-hidden p-[2px]">
                <div className="bg-[#408A71] h-full" style={{ width: '68%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[#F5F7F6] mb-1">
                <span>[TOPIC: Adaptogenic Wellness]</span>
                <span className="text-[#B0E4CC]">+96%</span>
              </div>
              <div className="w-full bg-[#091413] h-3.5 border border-[#285A48] rounded-sm overflow-hidden p-[2px]">
                <div className="bg-[#285A48] h-full" style={{ width: '51%' }}></div>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-[#285A48] space-y-1.5 text-[10px] text-[#408A71]">
            <div>&gt; INGESTING REDDIT CORE FEEDS: 124,500 RECORDS OK</div>
            <div>&gt; RUNNING SPACY TOKENIZER ENGINE... DONE (3.4s)</div>
            <div>&gt; PROPHET TIME-SERIES CURVE COMPLETE (95.6% CONFIDENCE)</div>
          </div>
        </div>
      </section>

      {/* Platform Features Grid */}
      <section className="py-20 bg-[#122420]/30 border-y border-[#285A48]/30 px-6" id="features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold mb-4">Enterprise Social Forecast System</h2>
            <p className="text-[#A7C3B7] max-w-xl mx-auto">No generic AI chat interfaces. We deliver structured numerical dashboards rooted in statistics, time-series forecasting, and natural language modeling.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#091413]/80 border border-[#285A48] p-6 rounded-sm">
              <div className="bg-[#285A48]/50 text-[#B0E4CC] w-12 h-12 flex items-center justify-center rounded-sm mb-6 border border-[#B0E4CC]/20">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">Trend Detection Core</h3>
              <p className="text-[#A7C3B7] text-sm leading-relaxed">
                Aggregates velocity, user momentum, sentiment weights, and raw talk volume into an objective TrendScore between 0 and 100 points, filtered dynamically.
              </p>
            </div>

            <div className="bg-[#091413]/80 border border-[#285A48] p-6 rounded-sm">
              <div className="bg-[#285A48]/50 text-[#B0E4CC] w-12 h-12 flex items-center justify-center rounded-sm mb-6 border border-[#B0E4CC]/20">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">Prophet Forecasting Engine</h3>
              <p className="text-[#A7C3B7] text-sm leading-relaxed">
                Generates time-series projections of mention volumes for 7, 30, and 90 days. Built with structural holiday components and confidence intervals boundaries.
              </p>
            </div>

            <div className="bg-[#091413]/80 border border-[#285A48] p-6 rounded-sm">
              <div className="bg-[#285A48]/50 text-[#B0E4CC] w-12 h-12 flex items-center justify-center rounded-sm mb-6 border border-[#B0E4CC]/20">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">NLP Tokenization & Topic Modeling</h3>
              <p className="text-[#A7C3B7] text-sm leading-relaxed">
                Applies spaCy lemmatization and cluster modeling (BERTopic/HDBSCAN) to discover hidden discussion themes and keyword relationships without manual tagging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Workflow section */}
      <section className="py-20 max-w-7xl mx-auto px-6" id="workflow">
        <div className="text-center mb-16" id="workflow-header">
          <h2 className="font-display text-3xl font-bold mb-4">The Ingestion & Modeling Pipeline</h2>
          <p className="text-[#A7C3B7] max-w-xl mx-auto">Continuous data collection and feature orchestration mapped for production environments.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative" id="pipeline-steps">
          <div className="border border-[#285A48] p-5 bg-[#122420]/20 rounded-sm relative">
            <div className="absolute top-4 right-4 text-[#B0E4CC]/20 font-mono text-4xl font-black">01</div>
            <div className="text-[#B0E4CC] mb-4 font-mono text-sm uppercase tracking-widest font-bold">1. Ingest Raw Feeds</div>
            <h4 className="font-display text-lg font-bold mb-2 text-[#F5F7F6]">Multi-Platform Scrapers</h4>
            <p className="text-[#A7C3B7] text-xs leading-relaxed">Continuous cron scrapes across YouTube, X, Reddit, Pinterest, news, and reels, saving database entries to postgres raw indexes.</p>
          </div>

          <div className="border border-[#285A48] p-5 bg-[#122420]/30 rounded-sm relative">
            <div className="absolute top-4 right-4 text-[#B0E4CC]/20 font-mono text-4xl font-black">02</div>
            <div className="text-[#B0E4CC] mb-4 font-mono text-sm uppercase tracking-widest font-bold">2. NLP Cleansing</div>
            <h4 className="font-display text-lg font-bold mb-2 text-[#F5F7F6]">Lemmatize & Tokenize</h4>
            <p className="text-[#A7C3B7] text-xs leading-relaxed">Runs spaCy taggers and stopword cleaning models, isolating named products and organizations as raw signals vectors.</p>
          </div>

          <div className="border border-[#285A48] p-5 bg-[#122420]/20 rounded-sm relative">
            <div className="absolute top-4 right-4 text-[#B0E4CC]/20 font-mono text-4xl font-black">03</div>
            <div className="text-[#B0E4CC] mb-4 font-mono text-sm uppercase tracking-widest font-bold">3. Clustering Engine</div>
            <h4 className="font-display text-lg font-bold mb-2 text-[#F5F7F6]">HDBSCAN Clustering</h4>
            <p className="text-[#A7C3B7] text-xs leading-relaxed">Embeds token lists using DistilBERT transformers, mapping nearby topics to identify emerging clusters automatically.</p>
          </div>

          <div className="border border-[#285A48] p-5 bg-[#122420]/30 rounded-sm relative">
            <div className="absolute top-4 right-4 text-[#B0E4CC]/20 font-mono text-4xl font-black">04</div>
            <div className="text-[#B0E4CC] mb-4 font-mono text-sm uppercase tracking-widest font-bold">4. Predictive Curve</div>
            <h4 className="font-display text-lg font-bold mb-2 text-[#F5F7F6]">Time Series Forecasting</h4>
            <p className="text-[#A7C3B7] text-xs leading-relaxed">Applies Facebook Prophet additive modeling to output future trajectory paths with upper and lower margins errors.</p>
          </div>
        </div>
      </section>

      {/* Coverage Platforms & Channels */}
      <section className="py-20 bg-[#122420]/30 border-t border-[#285A48]/30 px-6" id="coverage">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl font-bold mb-4">Granular Platform Coverage</h2>
            <p className="text-[#A7C3B7] mb-6 leading-relaxed text-sm">
              We monitor the entire modern visual, textual, and video ecosystem to harvest cross-channel signals. Our system flags trend alignment indicators per specific social channel:
            </p>
            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div className="flex items-center gap-2 border border-[#285A48] bg-[#091413]/60 p-3 rounded-sm">
                <span className="text-[#B0E4CC] font-bold">Instagram:</span> Reels & Audio velocity
              </div>
              <div className="flex items-center gap-2 border border-[#285A48] bg-[#091413]/60 p-3 rounded-sm">
                <span className="text-[#B0E4CC] font-bold">X (Twitter):</span> Conversations clusters
              </div>
              <div className="flex items-center gap-2 border border-[#285A48] bg-[#091413]/60 p-3 rounded-sm">
                <span className="text-[#B0E4CC] font-bold">Reddit:</span> Community membership rises
              </div>
              <div className="flex items-center gap-2 border border-[#285A48] bg-[#091413]/60 p-3 rounded-sm">
                <span className="text-[#B0E4CC] font-bold">Pinterest:</span> Design boards clusters
              </div>
              <div className="flex items-center gap-2 border border-[#285A48] bg-[#091413]/60 p-3 rounded-sm">
                <span className="text-[#B0E4CC] font-bold">YouTube:</span> Visual content themes
              </div>
              <div className="flex items-center gap-2 border border-[#285A48] bg-[#091413]/60 p-3 rounded-sm">
                <span className="text-[#B0E4CC] font-bold">News & PR:</span> Global startup and material signals
              </div>
            </div>
          </div>
          <div className="bg-[#091413] border border-[#285A48] p-6 rounded-sm font-mono text-xs">
            <h3 className="text-[#F5F7F6] font-bold mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#B0E4CC] rounded-full inline-block"></span>
              CROSS-CHANNEL ALIGNMENT LOGS
            </h3>
            <div className="space-y-4 text-[11px] text-[#A7C3B7]">
              <div>
                <div className="text-[#B0E4CC]">[FLAGGED: AI Video Generation Models]</div>
                <div>Reddit: +345% discussions | YouTube: 41 trending tutorials | news: Meta & Google PR release logs</div>
              </div>
              <div className="border-t border-[#285A48]/30 pt-3">
                <div className="text-[#B0E4CC]">[FLAGGED: Neo-Brutalist Steel & Chrome]</div>
                <div>Pinterest: +450% pin boards | Instagram: High engagement growth over aesthetic carousels</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Profile */}
      <section className="py-20 max-w-7xl mx-auto px-6" id="tech">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl font-bold mb-4">The Pure-Python & SQL Modeling Stack</h2>
          <p className="text-[#A7C3B7] max-w-xl mx-auto text-sm">How we build and configure the machine learning, data engineering, and automation architecture.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-center">
          <div className="border border-[#285A48] p-4 bg-[#122420]/20 rounded-sm">
            <div className="font-display font-bold text-[#F5F7F6]">FastAPI</div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-[#408A71] mt-1">Backend Core</div>
          </div>
          <div className="border border-[#285A48] p-4 bg-[#122420]/20 rounded-sm">
            <div className="font-display font-bold text-[#F5F7F6]">scikit-learn</div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-[#408A71] mt-1">Algorithms Base</div>
          </div>
          <div className="border border-[#285A48] p-4 bg-[#122420]/20 rounded-sm">
            <div className="font-display font-bold text-[#F5F7F6]">Prophet</div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-[#408A71] mt-1">Forecasting</div>
          </div>
          <div className="border border-[#285A48] p-4 bg-[#122420]/20 rounded-sm">
            <div className="font-display font-bold text-[#F5F7F6]">spaCy</div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-[#408A71] mt-1">NLP Parsing</div>
          </div>
          <div className="border border-[#285A48] p-4 bg-[#122420]/20 rounded-sm">
            <div className="font-display font-bold text-[#F5F7F6]">PostgreSQL</div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-[#408A71] mt-1">Relational DB</div>
          </div>
          <div className="border border-[#285A48] p-4 bg-[#122420]/20 rounded-sm">
            <div className="font-display font-bold text-[#F5F7F6]">MLflow</div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-[#408A71] mt-1">Experiment Tracking</div>
          </div>
        </div>
      </section>

      {/* CTA Button */}
      <section className="py-24 bg-[#122420] text-center border-t border-[#285A48] px-6" id="cta">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-4xl font-bold mb-4">Deploy Enterprise Sentiment Insights</h2>
          <p className="text-[#A7C3B7] mb-8 text-sm">Gain access to the executive forecasting panel containing statistical models, automated logs, and downloadable pipeline reports.</p>
          <button
            onClick={onEnterApp}
            className="bg-[#B0E4CC] hover:bg-[#F5F7F6] text-[#091413] font-display font-bold px-8 py-4 rounded-sm inline-flex items-center gap-3 text-base transition-all group"
            id="cta-launch-workspace"
          >
            Launch Intelligent Trend Panel
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#285A48]/30 py-8 px-6 text-center text-xs text-[#A7C3B7]/60 max-w-7xl mx-auto" id="landing-footer">
        <div>© 2026 TrendPulse social Intelligence. Built for venture-backed enterprise insight acquisition. All Rights Reserved.</div>
      </footer>
    </div>
  );
}
