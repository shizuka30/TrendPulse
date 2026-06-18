import React, { useState } from 'react';
import { DATABASE_TABLES, FAST_API_ENDPOINTS, PYTHON_PYDANTIC_CODE, AUTOMATION_PIPELINES, DOCKER_DEPLOY_CODE, MLFLOW_METRICS_DUMMY } from '../data';
import { DatabaseSchemaTable, FastAPIEndpoint, MLPipelineStatus } from '../types';
import { Database, Terminal, Code, Cpu, Activity, Send, Play, Layers, ExternalLink, RefreshCw, Check } from 'lucide-react';

export default function ArchitectureCenterView() {
  const [activeArchitectSubtab, setActiveArchitectSubtab] = useState<'flowchart' | 'database' | 'fastapi' | 'pydantic' | 'pipelines' | 'mlflow'>('flowchart');
  
  // States for FastAPI simulated client
  const [selectedEndpointPath, setSelectedEndpointPath] = useState<string>('/api/v1/trends');
  const [apiRequestBody, setApiRequestBody] = useState<string>('{\n  "platforms": ["reddit", "pinterest"],\n  "depth_count": 5000,\n  "bypass_cache": true\n}');
  const [apiResponseBody, setApiResponseBody] = useState<string>('');
  const [isCallingApi, setIsCallingApi] = useState<boolean>(false);

  // States for Pipeline operations simulator
  const [activePipelines, setActivePipelines] = useState<MLPipelineStatus[]>(AUTOMATION_PIPELINES);
  const [runningPipelineName, setRunningPipelineName] = useState<string | null>(null);
  const [pipelineProgress, setPipelineProgress] = useState<number>(0);

  // Trigger API execution simulation
  const handleExecuteAPI = () => {
    setIsCallingApi(true);
    setApiResponseBody('// Requesting FastAPI core socket...\n');
    setTimeout(() => {
      const match = FAST_API_ENDPOINTS.find(e => e.path === selectedEndpointPath);
      if (match) {
        setApiResponseBody(match.responseBody);
      } else {
        setApiResponseBody(`{\n  "error": "Endpoint mapping not resolved"\n}`);
      }
      setIsCallingApi(false);
    }, 600);
  };

  // Trigger manual Pipeline operation simulation
  const handleTriggerPipeline = (pipelineName: string) => {
    setRunningPipelineName(pipelineName);
    setPipelineProgress(0);
    
    // Simulate progression interval
    const interval = setInterval(() => {
      setPipelineProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setRunningPipelineName(null);
            // Append success metrics
            setActivePipelines(pipelines => 
              pipelines.map(p => {
                if (p.name === pipelineName) {
                  return {
                    ...p,
                    lastRun: 'Just now',
                    status: 'success',
                    metrics: {
                      ...p.metrics,
                      'Last Trigger Duration': '15.4s',
                      'Runs Initiated': (Number(p.metrics['Runs Initiated'] || 1) + 1)
                    }
                  };
                }
                return p;
              })
            );
          }, 300);
          return 100;
        }
        return prev + 20;
      });
    }, 1500);
  };

  return (
    <div className="space-y-6" id="architecture-view-wrapper">
      {/* Overview */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#285A48]/30 pb-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F5F7F6]" id="arch-heading">MLOps & Architecture Hub</h2>
          <p className="text-xs text-[#A7C3B7] mt-1">Direct developer sandbox containing system blueprints, relational database constraints, runnable APIs, and pipeline orchestrators.</p>
        </div>
        
        {/* Sub-tabs selector */}
        <div className="flex flex-wrap gap-1.5 mt-3 sm:mt-0 font-mono text-xs">
          {[
            { id: 'flowchart', label: 'System Blueprints' },
            { id: 'database', label: 'Postgres DDL Schema' },
            { id: 'fastapi', label: 'FastAPI Interactive Swagger' },
            { id: 'pydantic', label: 'Pydantic Models' },
            { id: 'pipelines', label: 'Orchestrator Terminal' },
            { id: 'mlflow', label: 'MLflow Runs Tracking' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveArchitectSubtab(item.id as any)}
              className={`px-3 py-1.5 text-[10.5px] border rounded-sm tracking-wide cursor-pointer ${
                activeArchitectSubtab === item.id
                  ? 'bg-[#285A48] text-[#B0E4CC] border-[#B0E4CC]'
                  : 'bg-[#122420]/30 text-[#A7C3B7] border-[#285A48]/40 hover:border-[#285A48]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Tab Displays */}
      <div id="arch-primary-tab-layout">
        
        {/* Tab 1: System Blueprints (SVG map) */}
        {activeArchitectSubtab === 'flowchart' && (
          <div className="bg-[#122420] border border-[#285A48]/55 p-6 rounded-sm space-y-6 animate-fadeIn" id="blueprint-layout">
            <h3 className="font-display font-medium text-xs text-[#B0E4CC] uppercase tracking-wider font-semibold">
              Platform Dataflow Schema Map
            </h3>
            
            {/* Modular SVG Flowchart representing full product architecture */}
            <div className="bg-[#091413]/70 p-4 border border-[#285A48]/40 rounded-sm overflow-x-auto">
              <svg viewBox="0 0 820 420" className="min-w-[800px] h-96 mx-auto overflow-visible">
                {/* Stage 1: Social Ingest */}
                <rect x="20" y="50" width="130" height="110" rx="3" className="fill-[#122420] stroke-[#408A71] stroke-1" />
                <text x="85" y="80" textAnchor="middle" className="fill-[#F5F7F6] font-display font-bold text-xs">Raw Ingestion</text>
                <text x="85" y="105" textAnchor="middle" className="fill-[#A7C3B7] font-mono text-[9px]">Scrapes APIs</text>
                <text x="85" y="125" textAnchor="middle" className="fill-[#B0E4CC] font-mono text-[9.5px]">Pinterest / Instagram / X</text>

                {/* Arrow Connector */}
                <line x1="150" y1="105" x2="200" y2="105" stroke="#B0E4CC" strokeWidth="1" strokeDasharray="4,4" />
                <polygon points="195,102 201,105 195,108" className="fill-[#B0E4CC]" />

                {/* Stage 2: Ingest database (PostgreSQL raw table) */}
                <rect x="200" y="50" width="120" height="110" rx="3" className="fill-[#122420] stroke-[#408A71] stroke-1" />
                <text x="260" y="80" textAnchor="middle" className="fill-[#F5F7F6] font-display font-bold text-xs">Postgres raw_feeds</text>
                <text x="260" y="105" textAnchor="middle" className="fill-[#A7C3B7] font-mono text-[9px]">Buffer logs</text>
                <text x="260" y="125" textAnchor="middle" className="fill-[#B0E4CC] font-mono text-[9px]">JSONB raw_payload</text>

                {/* Arrow Connector */}
                <line x1="320" y1="105" x2="370" y2="105" stroke="#B0E4CC" strokeWidth="1" />
                <polygon points="365,102 371,105 365,108" className="fill-[#B0E4CC]" />

                {/* Stage 3: spaCy NLP processing */}
                <rect x="370" y="50" width="130" height="110" rx="3" className="fill-[#122420] stroke-[#408A71] stroke-1" />
                <text x="435" y="80" textAnchor="middle" className="fill-[#F5F7F6] font-display font-bold text-xs">spaCy NLP Parser</text>
                <text x="435" y="105" textAnchor="middle" className="fill-[#A7C3B7] font-mono text-[9px]">Tokenize & Lemmatize</text>
                <text x="435" y="125" textAnchor="middle" className="fill-[#B0E4CC] font-mono text-[9.5px]">Extract Nouns/Entities</text>

                {/* Arrow Connector */}
                <line x1="500" y1="105" x2="550" y2="105" stroke="#B0E4CC" strokeWidth="1" strokeDasharray="4,4" />
                <polygon points="545,102 551,105 545,108" className="fill-[#B0E4CC]" />

                {/* Stage 4: Transformer embedding & HDBSCAN clustering */}
                <rect x="550" y="50" width="130" height="110" rx="3" className="fill-[#122420] stroke-[#408A71] stroke-1" />
                <text x="615" y="80" textAnchor="middle" className="fill-[#F5F7F6] font-display font-bold text-xs">BERTopic model</text>
                <text x="615" y="105" textAnchor="middle" className="fill-[#A7C3B7] font-mono text-[9px]">Clustering & themes</text>
                <text x="615" y="125" textAnchor="middle" className="fill-[#B0E4CC] font-mono text-[9px]">HDBSCAN Vectors map</text>

                {/* Connector down side */}
                <path d="M 680 105 L 730 105 L 730 260 L 680 260" fill="none" stroke="#B0E4CC" strokeWidth="1" />
                <polygon points="685,257 679,260 685,263" className="fill-[#B0E4CC]" />

                {/* Stage 5: Time Series Prophet */}
                <rect x="550" y="210" width="130" height="110" rx="3" className="fill-[#122420] stroke-[#408A71] stroke-1" />
                <text x="615" y="240" textAnchor="middle" className="fill-[#F5F7F6] font-display font-bold text-xs">Prophet Forecasting</text>
                <text x="615" y="265" textAnchor="middle" className="fill-[#A7C3B7] font-mono text-[9px]">Fit additive curves</text>
                <text x="615" y="285" textAnchor="middle" className="fill-[#B0E4CC] font-mono text-[9px]">7-30-90d projections</text>

                {/* Arrow Connector */}
                <line x1="550" y1="265" x2="500" y2="265" stroke="#B0E4CC" strokeWidth="1" />
                <polygon points="505,262 499,265 505,268" className="fill-[#B0E4CC]" />

                {/* Stage 6: Postgres aggregated forecasts */}
                <rect x="370" y="210" width="130" height="110" rx="3" className="fill-[#122420] stroke-[#408A71] stroke-1" />
                <text x="435" y="240" textAnchor="middle" className="fill-[#F5F7F6] font-display font-bold text-xs">Postgres trend_forecasts</text>
                <text x="435" y="265" textAnchor="middle" className="fill-[#A7C3B7] font-mono text-[9px]">Durable caching tables</text>
                <text x="435" y="285" textAnchor="middle" className="fill-[#B0E4CC] font-mono text-[9px]">JSONB model bounds</text>

                {/* Arrow Connector */}
                <line x1="370" y1="265" x2="320" y2="265" stroke="#B0E4CC" strokeWidth="1" strokeDasharray="4,4" />
                <polygon points="325,262 319,265 325,268" className="fill-[#B0E4CC]" />

                {/* Stage 7: FastAPI Web Server router */}
                <rect x="200" y="210" width="120" height="110" rx="3" className="fill-[#122420] stroke-[#B0E4CC] stroke-1" />
                <text x="260" y="240" textAnchor="middle" className="fill-[#F5F7F6] font-display font-bold text-xs">FastAPI endpoints</text>
                <text x="260" y="265" textAnchor="middle" className="fill-[#A7C3B7] font-mono text-[9px]">JSON serialization</text>
                <text x="260" y="285" textAnchor="middle" className="fill-[#B0E4CC] font-mono text-[9.5px]">/api/v1/trends</text>

                {/* Arrow Connector */}
                <line x1="200" y1="265" x2="150" y2="265" stroke="#B0E4CC" strokeWidth="1" />
                <polygon points="155,262 149,265 155,268" className="fill-[#B0E4CC]" />

                {/* Stage 8: Streamlit Panel */}
                <rect x="20" y="210" width="130" height="110" rx="3" className="fill-[#122420] stroke-[#408A71] stroke-1" />
                <text x="85" y="240" textAnchor="middle" className="fill-[#F5F7F6] font-display font-bold text-xs">Streamlit UI Layer</text>
                <text x="85" y="265" textAnchor="middle" className="fill-[#A7C3B7] font-mono text-[9px]">Visual gauges panels</text>
                <text x="85" y="285" textAnchor="middle" className="fill-[#B0E4CC] font-mono text-[8.5px]">Plotly, Altair, Streamlit</text>

                {/* Outer frame annotations */}
                <text x="85" y="370" textAnchor="middle" className="fill-[#408A71] font-mono text-[10px]">INBOUND INGRESS</text>
                <text x="435" y="370" textAnchor="middle" className="fill-[#408A71] font-mono text-[10px]">PIPELINES COMPUTATION</text>
                <text x="730" y="370" textAnchor="middle" className="fill-[#408A71] font-mono text-[10px]">FEEDBACK REGISTRARS</text>
              </svg>
            </div>
            
            <p className="font-sans text-xs text-[#A7C3B7] leading-relaxed">
              *The flowchart mapping represents scheduled batch orchestration modules. In production, raw logs are collected by container chronjobs, processed by spaCy NLP and HuggingFace models, indexed into a secure PostgreSQL instance, and served through a clean FastAPI gateway to the dashboard interface.
            </p>
          </div>
        )}

        {/* Tab 2: Postgres DDL Scheme tables */}
        {activeArchitectSubtab === 'database' && (
          <div className="bg-[#122420] border border-[#285A48]/55 p-6 rounded-sm space-y-6 animate-fadeIn" id="ddl-tables-layout">
            <h3 className="font-display font-medium text-xs text-[#B0E4CC] uppercase tracking-wider font-semibold">
              PostgreSQL Schema & Tables Model Relations
            </h3>
            
            <div className="space-y-6">
              {DATABASE_TABLES.map((table: DatabaseSchemaTable) => (
                <div key={table.name} className="border border-[#285A48] bg-[#091413]/50 rounded-sm overflow-hidden">
                  <div className="bg-[#285A48]/30 px-4 py-2 flex justify-between items-center border-b border-[#285A48]">
                    <span className="font-mono text-sm font-bold text-[#F5F7F6]">&#x25A6; TABLE: {table.name}</span>
                    <span className="text-[10px] font-mono text-[#A7C3B7]">{table.description}</span>
                  </div>
                  <table className="w-full text-left font-mono text-xs">
                    <thead>
                      <tr className="bg-[#122420] text-[#A7C3B7] border-b border-[#285A48]/30">
                        <th className="p-3">Column</th>
                        <th className="p-3">SQL Type</th>
                        <th className="p-3">Constraints</th>
                        <th className="p-3">Annotation / Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#285A48]/10 text-[11px] text-[#A7C3B7]">
                      {table.columns.map(col => (
                        <tr key={col.name} className="hover:bg-[#285A48]/10">
                          <td className="p-3 font-bold text-[#F5F7F6]">{col.name}</td>
                          <td className="p-3 text-[#B0E4CC]">{col.type}</td>
                          <td className="p-3 text-yellow-500 font-bold">{col.constraints || '—'}</td>
                          <td className="p-3 leading-tight">{col.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: FastAPI Swagger Simulator */}
        {activeArchitectSubtab === 'fastapi' && (
          <div className="bg-[#122420] border border-[#285A48]/55 p-6 rounded-sm space-y-6 animate-fadeIn" id="fastapi-routes-playground">
            <h3 className="font-display font-medium text-xs text-[#B0E4CC] uppercase tracking-wider font-semibold">
              FastAPI Interactive Swaggers Gateway Playground
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono text-xs">
              {/* Endpoint selection & inputs */}
              <div className="space-y-4 bg-[#091413]/75 p-4 border border-[#285A48]/40 rounded-sm">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase text-[#A7C3B7]">Select API Route Target</label>
                  <select
                    value={selectedEndpointPath}
                    onChange={(e) => {
                      setSelectedEndpointPath(e.target.value);
                      const match = FAST_API_ENDPOINTS.find(item => item.path === e.target.value);
                      if (match && match.requestBody) {
                        setApiRequestBody(match.requestBody);
                      } else {
                        setApiRequestBody('');
                      }
                      setApiResponseBody('');
                    }}
                    className="w-full bg-[#122420] border border-[#285A48] p-2 text-xs text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC]"
                  >
                    {FAST_API_ENDPOINTS.map(endpoint => (
                      <option key={endpoint.path} value={endpoint.path}>
                        [{endpoint.method}] {endpoint.path} — {endpoint.summary}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Optional Request Body edit panel */}
                {selectedEndpointPath === '/api/v1/pipelines/ingest' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase text-[#A7C3B7]">API Request Payload (JSON)</label>
                    <textarea
                      value={apiRequestBody}
                      onChange={(e) => setApiRequestBody(e.target.value)}
                      rows={5}
                      className="w-full bg-[#122420] border border-[#285A48] p-3 text-xs text-[#F5F7F6] font-mono focus:outline-none focus:border-[#B0E4CC] rounded-sm"
                    />
                  </div>
                )}

                <button
                  onClick={handleExecuteAPI}
                  disabled={isCallingApi}
                  className="w-full py-2.5 bg-[#B0E4CC] hover:bg-[#F5F7F6] text-[#091413] font-display font-bold rounded-sm transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {isCallingApi ? 'Transmitting Socket Package...' : 'Execute API Request'}
                </button>
              </div>

              {/* Outputs Sandbox terminal */}
              <div className="flex flex-col justify-between bg-[#091413] border border-[#285A48]/60 rounded-sm p-4 relative">
                <div className="text-[10px] uppercase text-[#408A71] mb-2 tracking-widest block border-b border-[#285A48]/20 pb-2">Response Socket Output Logs</div>
                
                <pre className="text-[11px] text-[#A7C3B7] h-56 overflow-y-auto overflow-x-auto whitespace-pre leading-relaxed font-mono p-1">
                  {apiResponseBody || '// Select Endpoint, and execute command...'}
                </pre>

                <div className="mt-4 pt-2 border-t border-[#285A48]/20 text-[9px] text-[#408A71] flex justify-between">
                  <span>FastAPI HTTP Header: 200 OK</span>
                  <span>Serialization: application/json</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Pydantic Code schema */}
        {activeArchitectSubtab === 'pydantic' && (
          <div className="bg-[#122420] border border-[#285A48]/55 p-6 rounded-sm space-y-4 animate-fadeIn" id="pydantic-code-cards">
            <div className="flex justify-between items-center pb-2 border-b border-[#285A48]/30">
              <h3 className="font-display font-medium text-xs text-[#B0E4CC] uppercase tracking-wider font-semibold flex items-center gap-1">
                <Code className="w-4 h-4" /> Python Pydantic Models Ingestion Contracts
              </h3>
              <span className="text-[10px] font-mono text-[#A7C3B7]">Pydantic v2 compliant models</span>
            </div>

            <pre className="bg-[#091413] border border-[#285A48]/50 p-4 rounded-sm text-xs text-[#A7C3B7] overflow-x-auto leading-relaxed font-mono">
              {PYTHON_PYDANTIC_CODE}
            </pre>
          </div>
        )}

        {/* Tab 5: Pipelines Operations Terminal */}
        {activeArchitectSubtab === 'pipelines' && (
          <div className="bg-[#122420] border border-[#285A48]/55 p-6 rounded-sm space-y-6 animate-fadeIn" id="ml-pipeline-terminal">
            <h3 className="font-display font-medium text-xs text-[#B0E4CC] uppercase tracking-wider font-semibold border-b border-[#285A48]/30 pb-2">
              Automated MLOps Pipeline Orchestrator Terminal
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Pipelines list (5 cols) */}
              <div className="lg:col-span-5 space-y-3">
                {activePipelines.map(pipe => {
                  const isRunning = runningPipelineName === pipe.name;
                  return (
                    <div 
                      key={pipe.name} 
                      className={`border p-4 rounded-sm space-y-3 transition-colors ${
                        isRunning 
                          ? 'border-[#B0E4CC] bg-[#285A48]/30' 
                          : 'border-[#285A48]/50 bg-[#091413]/40 hover:border-[#285A48]'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="font-mono text-[11px] font-bold text-[#F5F7F6] leading-snug">{pipe.name}</div>
                        <span className={`px-1.5 py-0.5 rounded-sm font-mono text-[9px] uppercase font-black ${
                          pipe.status === 'success' 
                            ? 'bg-emerald-500/25 text-emerald-400 border border-emerald-400/20' 
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {pipe.status}
                        </span>
                      </div>

                      {/* Run details list */}
                      <div className="space-y-1 text-[10px] font-mono text-[#A7C3B7]">
                        <div className="flex justify-between"><span>Last Evaluated:</span> <strong>{pipe.lastRun}</strong></div>
                        {Object.entries(pipe.metrics).map(([k, v]) => (
                          <div key={k} className="flex justify-between">
                            <span>{k}:</span> <strong>{v}</strong>
                          </div>
                        ))}
                      </div>

                      {/* Trigger manually */}
                      <button
                        onClick={() => handleTriggerPipeline(pipe.name)}
                        disabled={runningPipelineName !== null}
                        className={`w-full py-1.5 font-mono text-[10px] font-bold tracking-wider rounded-sm transition-colors border flex items-center justify-center gap-1 cursor-pointer ${
                          runningPipelineName !== null 
                            ? 'bg-[#285A48]/20 border-[#285A48]/20 text-[#408A71] cursor-not-allowed' 
                            : 'bg-[#285A48] hover:bg-[#408A71] text-[#B0E4CC] border-[#B0E4CC]/30'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5" />
                        Trigger Pipeline execution
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Logs output board (7 cols) */}
              <div className="lg:col-span-7 bg-[#091413] border border-[#285A48]/60 p-5 rounded-sm font-mono text-xs flex flex-col justify-between min-h-[300px]" id="pipelines-live-logs">
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-[#285A48]/30 pb-2">
                    <span className="text-[10px] uppercase text-[#408A71] tracking-widest">Pipeline execution event streams</span>
                    <span className="text-[9px] text-[#B0E4CC] bg-[#285A48]/40 px-1.5 rounded-sm animate-pulse">STREAMING LIVE</span>
                  </div>

                  {/* Progress bars if active */}
                  {runningPipelineName ? (
                    <div className="space-y-2 p-3 bg-[#122420]/50 border border-[#285A48]/55 rounded-sm">
                      <div className="flex justify-between text-[10px] text-[#F5F7F6]">
                        <span className="truncate flex items-center gap-1.5">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Running: {runningPipelineName}
                        </span>
                        <span>{pipelineProgress}%</span>
                      </div>
                      <div className="w-full bg-[#091413] h-2.5 rounded-sm border border-[#285A48] overflow-hidden p-[1px]">
                        <div className="h-full bg-[#B0E4CC] transition-all" style={{ width: `${pipelineProgress}%` }}></div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-[10px] text-[#408A71] italic text-center py-4">Trigger any pipeline execution to inspect live logger parameters.</div>
                  )}

                  {/* Active logs stream output list */}
                  <div className="space-y-2 overflow-y-auto text-[10.5px] max-h-72 select-text text-[#A7C3B7] p-1">
                    {runningPipelineName ? (
                      <div>
                        <div>[INFO] Initializing sandbox sequence trigger for: {runningPipelineName}...</div>
                        <div>[DEBUG] Binding thread pool buffers limits...</div>
                        {pipelineProgress >= 40 && <div>[INFO] Successfully mapped target tables datasets and cached variables...</div>}
                        {pipelineProgress >= 80 && <div>[DEBUG] Recalculating metrics and accuracy benchmarks...</div>}
                        {pipelineProgress >= 100 && <div>[SUCCESS] Pipeline successfully completed. Status updated!</div>}
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {activePipelines.flatMap(p => p.logs).slice(-6).map((logLine, lineIdx) => (
                          <div key={lineIdx} className={logLine.includes('[SUCCESS]') ? 'text-emerald-400' : (logLine.includes('[DEBUG]') ? 'text-[#408A71]' : '')}>
                            {logLine}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#285A48]/20 text-[9px] text-[#408A71] flex justify-between">
                  <span>Engine: Python 3.11.4 container API</span>
                  <span>APScheduler triggers: Enabled</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 6: MLflow runs tracking logs */}
        {activeArchitectSubtab === 'mlflow' && (
          <div className="bg-[#122420] border border-[#285A48]/55 p-6 rounded-sm space-y-4 animate-fadeIn" id="mlflow-logs-card">
            <div className="flex justify-between items-center pb-2 border-b border-[#285A48]/30">
              <h3 className="font-display font-medium text-xs text-[#B0E4CC] uppercase tracking-wider font-semibold flex items-center gap-1">
                <Activity className="w-4 h-4 text-rose-400" /> MLflow Staged Models Metrics Logs
              </h3>
              <span className="text-[10px] font-mono text-[#A7C3B7]">Interactive MLFlow experiment dashboard</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs rounded-sm overflow-hidden text-[#A7C3B7]">
                <thead>
                  <tr className="bg-[#091413] text-[#F5F7F6] border-b border-[#285A48]/60">
                    <th className="p-3">Run ID / Slug</th>
                    <th className="p-3">Model Family</th>
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Registered Parameters</th>
                    <th className="p-3 text-right">RMSE Error</th>
                    <th className="p-3 text-right font-bold">MAE Error</th>
                    <th className="p-3 text-center">Telemetry Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#285A48]/20">
                  {MLFLOW_METRICS_DUMMY.map((run, idx) => (
                    <tr key={idx} className="hover:bg-[#285A48]/20 transition-colors">
                      <td className="p-3 text-rose-400 font-bold">{run.runId}</td>
                      <td className="p-3 text-[#F5F7F6]">{run.model}</td>
                      <td className="p-3 text-[11px]">{run.date}</td>
                      <td className="p-3 text-[11px] truncate max-w-xs">{run.parameters}</td>
                      <td className="p-3 text-right">{run.rmse}</td>
                      <td className="p-3 text-right text-[#B0E4CC] font-bold">{run.mae}</td>
                      <td className="p-3 text-center">
                        <span className="bg-[#285A48]/40 border border-emerald-400/20 px-1.5 py-0.5 rounded-sm text-emerald-400 text-[9px] uppercase">
                          {run.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <p className="font-mono text-[10px] text-[#408A71] text-right mt-2">*MLflow runs are logged utilizing ml_logger.py SDK connectors inside background worker images.</p>
          </div>
        )}
      </div>
    </div>
  );
}
