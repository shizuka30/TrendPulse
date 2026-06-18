import React, { useState } from 'react';
import { Settings, Shield, Save, RefreshCcw, Database, HardDrive, Cpu, Terminal, Check } from 'lucide-react';

export default function SettingsView() {
  const [dataSources, setDataSources] = useState({
    instagram: true,
    pinterest: true,
    twitterX: true,
    reddit: true,
    youtube: true,
    news: true
  });

  const [refreshFrequency, setRefreshFrequency] = useState('2');
  const [activeModel, setActiveModel] = useState('prophet-additive');
  const [scrapedDepth, setScrapedDepth] = useState(5000);
  const [mlflowUri, setMlflowUri] = useState('http://mlflow-server.internal:5000');
  const [postgresPoolSize, setPostgresPoolSize] = useState(25);
  const [hasSaved, setHasSaved] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSaved(true);
    setTimeout(() => {
      setHasSaved(false);
    }, 1500);
  };

  return (
    <div className="space-y-6" id="settings-view-wrapper">
      {/* Title */}
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F5F7F6]" id="settings-heading">System Preference Terminal</h2>
        <p className="text-xs text-[#A7C3B7] mt-1">Configure ingestion scripts depth, postgres pool boundaries, forecast solvers, and experiment logging integrations.</p>
      </div>

      <form onSubmit={handleSaveSettings} className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="settings-form">
        {/* Left main form controls - 8 cols */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section 1: Data Scrapers */}
          <div className="bg-[#122420] border border-[#285A48]/55 p-5 rounded-sm" id="sec-scrapers">
            <h3 className="font-display font-bold text-sm text-[#F5F7F6] mb-4 flex items-center gap-2">
              <RefreshCcw className="w-4 h-4 text-[#B0E4CC]" />
              Data Source Scraping Consoles
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 font-mono text-xs">
              {Object.entries(dataSources).map(([platform, enabled]) => (
                <label 
                  key={platform} 
                  className={`flex items-center justify-between p-3 border rounded-sm cursor-pointer transition-colors ${
                    enabled 
                      ? 'bg-[#285A48]/30 border-[#B0E4CC]/40 text-[#F5F7F6]' 
                      : 'bg-[#091413]/50 border-[#285A48]/40 text-[#A7C3B7]/50'
                  }`}
                >
                  <span className="capitalize">{platform.replace('twitterX', 'X (Twitter)')}</span>
                  <input 
                    type="checkbox"
                    checked={enabled}
                    onChange={() => setDataSources(prev => ({ ...prev, [platform]: !prev[platform as keyof typeof prev] }))}
                    className="accent-[#B0E4CC] w-4 h-4"
                  />
                </label>
              ))}
            </div>

            {/* Depth controls */}
            <div className="mt-4 pt-4 border-t border-[#285A48]/35 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5 font-mono text-xs text-[#A7C3B7]">
                <label className="uppercase text-[10px] tracking-wider block font-semibold">Minimum Scraped Content Row Depth / Run</label>
                <input 
                  type="number" 
                  value={scrapedDepth}
                  onChange={(e) => setScrapedDepth(Math.min(50000, Math.max(1000, Number(e.target.value))))}
                  className="w-full bg-[#091413] border border-[#285A48] px-3 py-2 text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC]"
                  id="scraped-depth-input"
                />
              </div>

              <div className="space-y-1.5 font-mono text-xs text-[#A7C3B7]">
                <label className="uppercase text-[10px] tracking-wider block font-semibold">Ingestion Inundation Interval</label>
                <select 
                  value={refreshFrequency} 
                  onChange={(e) => setRefreshFrequency(e.target.value)}
                  className="w-full bg-[#091413] border border-[#285A48] p-2 text-[#F5F7F6] focus:outline-none  focus:border-[#B0E4CC]"
                  id="refresh-frequency-dropdown"
                >
                  <option value="1">Every 1 hour (Real-Time Ingestion)</option>
                  <option value="2">Every 2 hours (Recommended)</option>
                  <option value="6">Every 6 hours</option>
                  <option value="24">Daily Ingestion Cron Cycle</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Machine Learning Options */}
          <div className="bg-[#122420] border border-[#285A48]/55 p-5 rounded-sm animate-fadeIn" id="sec-ml-configs">
            <h3 className="font-display font-bold text-sm text-[#F5F7F6] mb-4 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#B0E4CC]" />
              Machine Learning & Time-Series Engine
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs text-[#A7C3B7]">
              {/* Primary Curve Mode */}
              <div className="space-y-1.5">
                <label className="uppercase text-[10px] tracking-wider block font-bold">Default Forecasting Model Mode</label>
                <select 
                  value={activeModel} 
                  onChange={(e) => setActiveModel(e.target.value)}
                  className="w-full bg-[#091413] border border-[#285A48] p-2 text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC]"
                  id="default-model-dropdown"
                >
                  <option value="prophet-additive">Facebook Prophet (Additive Fit)</option>
                  <option value="xgboost">XGBoostRegressor Sequence Solver</option>
                  <option value="lstm">LSTM Recurring Neural Chain (Slow)</option>
                </select>
              </div>

              {/* MLflow Endpoint */}
              <div className="space-y-1.5">
                <label className="uppercase text-[10px] tracking-wider block font-bold">MLflow Experiments Server URI</label>
                <input 
                  type="text" 
                  value={mlflowUri}
                  onChange={(e) => setMlflowUri(e.target.value)}
                  className="w-full bg-[#091413] border border-[#285A48] px-3 py-2 text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC]"
                  id="mlflow-uri-input"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Relational Database Controls */}
          <div className="bg-[#122420] border border-[#285A48]/55 p-5 rounded-sm" id="sec-db-configs">
            <h3 className="font-display font-bold text-sm text-[#F5F7F6] mb-4 flex items-center gap-2">
              <Database className="w-4 h-4 text-[#B0E4CC]" />
              PostgreSQL Data Persistence Limits
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs text-[#A7C3B7]">
              {/* Connection Pools */}
              <div className="space-y-1.5">
                <label className="uppercase text-[10px] tracking-wider block font-semibold">Maximum Connection Pool Size</label>
                <input 
                  type="number" 
                  value={postgresPoolSize}
                  onChange={(e) => setPostgresPoolSize(Math.min(100, Math.max(5, Number(e.target.value))))}
                  className="w-full bg-[#091413] border border-[#285A48] px-3 py-2 text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC]"
                  id="db-pool-input"
                />
              </div>

              {/* Read replicas */}
              <div className="space-y-1.5">
                <label className="uppercase text-[10px] tracking-wider block font-semibold">Read Replicas Balance Strategy</label>
                <div className="py-2.5 text-xs text-emerald-400 font-bold">
                  Round-Robin Query Orchestration (Auto-routed)
                </div>
              </div>
            </div>
          </div>

          {/* Save trigger button row */}
          <div className="flex justify-end gap-3 font-mono text-xs">
            <button 
              type="submit"
              className="px-6 py-3 bg-[#B0E4CC] hover:bg-[#F5F7F6] text-[#091413] font-display font-bold rounded-sm transition-all flex items-center gap-2"
              id="btn-settings-save"
            >
              {hasSaved ? (
                <>
                  <Check className="w-4 h-4 text-emerald-800" />
                  Parameters Saved and Staged!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Apply Parameters Config
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right context telemetry explanation - 4 cols */}
        <div className="lg:col-span-4 bg-[#091413] border border-[#285A48]/55 p-5 rounded-sm font-mono text-xs space-y-4 text-[#A7C3B7]" id="settings-sidebar-explains">
          <h4 className="font-display font-bold text-sm text-[#F5F7F6] flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-[#B0E4CC]" />
            MLOps Integration Guide
          </h4>
          <p className="leading-relaxed text-[11px]">
            TrendPulse pipelines are built with MLOps best practices. Your settings above directly govern variables processed by Python container jobs on scheduled interval runs.
          </p>
          <div className="border-t border-[#285A48]/35 pt-4 space-y-3">
            <div>
              <strong className="text-[#F5F7F6] block">Database Balancing:</strong>
              <p className="text-[10px] mt-0.5 leading-relaxed">Pool bounds throttle SQL query constraints during heavy scraping runs to keep index response lag low.</p>
            </div>
            <div>
              <strong className="text-[#F5F7F6] block">MLflow Registration:</strong>
              <p className="text-[10px] mt-0.5 leading-relaxed">Training coefficients, mean absolute percentage error, and confidence bounds parameters are logged automatically to your telemetry server node.</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
