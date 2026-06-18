import React, { useState, useMemo } from 'react';
import { TrendItem, TrendForecast } from '../types';
import { FORECAST_MODELS_COMPARE, TREND_DATABASE } from '../data';
import { Sliders, LineChart, TrendingUp, Cpu, Info, RefreshCw } from 'lucide-react';

interface ForecastCenterViewProps {
  trends: TrendItem[];
}

export default function ForecastCenterView({ trends }: ForecastCenterViewProps) {
  const [selectedTrendId, setSelectedTrendId] = useState<string>(trends[0]?.id || '');
  const [modelType, setModelType] = useState<string>('Prophet (Additive)');
  const [projectionDays, setProjectionDays] = useState<number>(30);
  const [seasonalityMode, setSeasonalityMode] = useState<string>('additive');
  const [confidenceLevel, setConfidenceLevel] = useState<number>(95);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Get active trend
  const activeTrend = useMemo(() => {
    return trends.find(t => t.id === selectedTrendId) || trends[0];
  }, [selectedTrendId, trends]);

  // Run on-demand simulation effect
  const handleRecalculate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 700);
  };

  // Generate customized predictions points by parsing raw trend data and applying sliders modifiers
  const simulatedForecastPoints = useMemo(() => {
    if (!activeTrend) return [];
    
    // Choose modifier factors based on options selected to make it feel absolutely real and reactive
    let growthRateFactor = 1.0;
    if (modelType === 'XGBoostRegressor') growthRateFactor = 0.94;
    if (modelType === 'LSTM RNN (TensorFlow)') growthRateFactor = 1.05;

    let seasonalityFactor = seasonalityMode === 'multiplicative' ? 1.15 : 1.0;
    
    // Select correct interval bounds width percentage
    const multiplier = confidenceLevel === 95 ? 1.96 : (confidenceLevel === 90 ? 1.64 : 1.28);

    // Filter prediction array based on projection limit selected
    const baseForecastData = activeTrend.forecastData || [];
    const daysLimit = projectionDays;

    return baseForecastData
      .filter(item => item.daysAhead <= daysLimit)
      .map(item => {
        const valModifier = growthRateFactor * seasonalityFactor;
        const predictedMentions = Math.floor(item.predictedMentions * valModifier);
        const uncertainty = Math.floor((predictedMentions * 0.15) * (multiplier / 1.96));
        
        return {
          daysAhead: item.daysAhead,
          predictedMentions,
          lowerBound: Math.max(0, predictedMentions - uncertainty),
          upperBound: predictedMentions + uncertainty
        };
      });
  }, [activeTrend, modelType, projectionDays, seasonalityMode, confidenceLevel]);

  // Render a responsive full mathematical SVG chart representing past 14 days + predictions points!
  const renderForecastingChart = () => {
    if (!activeTrend) return null;

    const chartW = 600;
    const chartH = 220;

    // Concat historical data and selected forecast list
    const historyPoints = activeTrend.timeSeriesData.map((pt, idx) => ({
      label: `H${idx + 1}`,
      val: pt.mentions,
      isForecast: false,
      lower: pt.mentions,
      upper: pt.mentions
    }));

    const forecastPoints = simulatedForecastPoints.map(item => ({
      label: `+${item.daysAhead}d`,
      val: item.predictedMentions,
      isForecast: true,
      lower: item.lowerBound,
      upper: item.upperBound
    }));

    const unifiedPoints = [...historyPoints, ...forecastPoints];
    const valsList = unifiedPoints.flatMap(p => [p.val, p.lower, p.upper]);
    const maxVal = Math.max(...valsList) * 1.05;
    const minVal = Math.min(...valsList) * 0.95;
    const range = maxVal - minVal || 1;

    // Map to pixel coords
    const mappedCoords = unifiedPoints.map((pt, idx) => {
      const x = (idx / (unifiedPoints.length - 1)) * chartW;
      const y = chartH - ((pt.val - minVal) / range) * chartH;
      const yLower = chartH - ((pt.lower - minVal) / range) * chartH;
      const yUpper = chartH - ((pt.upper - minVal) / range) * chartH;
      return { x, y, yLower, yUpper, ...pt };
    });

    // SVG string for history path
    const histCoords = mappedCoords.filter(p => !p.isForecast);
    const futCoords = mappedCoords.filter(p => p.isForecast);

    const histPath = histCoords.reduce((acc, c, idx) => {
      return acc + `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y}`;
    }, '');

    // SVG path connecting history end point to forecast points
    const futPath = [histCoords[histCoords.length - 1], ...futCoords].reduce((acc, c, idx) => {
      if (!c) return acc;
      return acc + `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y}`;
    }, '');

    // Form a polygon path for the shaded confidence interval envelope of prediction points
    const confidenceEnvelopePoints = [
      ...futCoords.map(c => ({ x: c.x, y: c.yUpper })),
      ...[...futCoords].reverse().map(c => ({ x: c.x, y: c.yLower }))
    ];

    const envelopePath = confidenceEnvelopePoints.reduce((acc, c, idx) => {
      return acc + `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y}`;
    }, '') + ' Z';

    return (
      <div className="bg-[#091413]/60 border border-[#285A48]/50 p-4 rounded-sm relative" id="unified-forecast-chart">
        <div className="flex justify-between items-center mb-3">
          <div className="text-[10px] uppercase font-mono tracking-wider font-bold text-[#A7C3B7]">
            Historical (14d) vs Future Forecast ({projectionDays}d Projection Curve)
          </div>
          <div className="flex items-center gap-3 text-[10px] font-mono">
            <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 bg-[#408A71]"></span> Historical</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 bg-[#B0E4CC]"></span> Forecast Prediction</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#285A48] bg-opacity-40"></span> {confidenceLevel}% Confidence Envelope</span>
          </div>
        </div>

        <div className="relative">
          <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-56 overflow-visible">
            {/* Horizontal guidelines */}
            <line x1="0" y1={chartH * 0.25} x2={chartW} y2={chartH * 0.25} stroke="#285A48" strokeWidth="0.5" strokeDasharray="3,3" />
            <line x1="0" y1={chartH * 0.5} x2={chartW} y2={chartH * 0.5} stroke="#285A48" strokeWidth="0.5" strokeDasharray="3,3" />
            <line x1="0" y1={chartH * 0.75} x2={chartW} y2={chartH * 0.75} stroke="#285A48" strokeWidth="0.5" strokeDasharray="3,3" />

            {/* Vertical dividing line between History and Forecast */}
            {histCoords.length > 0 && (
              <line 
                x1={histCoords[histCoords.length - 1].x} 
                y1={0} 
                x2={histCoords[histCoords.length - 1].x} 
                y2={chartH} 
                stroke="#408A71" 
                strokeWidth="1" 
                strokeDasharray="4,4" 
              />
            )}

            {/* Shaded confidence envelope path */}
            {confidenceEnvelopePoints.length > 0 && (
              <path d={envelopePath} fill="#285A48" fillOpacity="0.35" />
            )}

            {/* History line (Dark Greenish) */}
            <path d={histPath} fill="none" stroke="#408A71" strokeWidth="2" />

            {/* Forecast predicted line (Accent Color) */}
            <path d={futPath} fill="none" stroke="#B0E4CC" strokeWidth="2" strokeDasharray="2,2" />

            {/* Interactive nodes */}
            {mappedCoords.map((pt, idx) => (
              <g key={idx}>
                <circle 
                  cx={pt.x} 
                  cy={pt.y} 
                  r={pt.isForecast ? 4.5 : 3} 
                  className={pt.isForecast ? 'fill-[#B0E4CC] stroke-[#091413] stroke-1' : 'fill-[#091413] stroke-[#408A71] stroke-1'} 
                />
              </g>
            ))}
          </svg>
        </div>

        <div className="flex justify-between text-[10px] font-mono text-[#A7C3B7] mt-3">
          <span>Start Point (-14 Days)</span>
          <span className="text-[#B0E4CC]">Prophet Partition Node</span>
          <span>Forecast End (+{projectionDays} Days)</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6" id="forecast-center-wrapper">
      {/* Title */}
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F5F7F6]" id="fc-heading">Core Forecast Modeling Center</h2>
        <p className="text-xs text-[#A7C3B7] mt-1">Predictive trajectory simulation powered by Facebook Prophet additive, XGBoost, and neural networks.</p>
      </div>

      {/* Grid Layout of parameters vs view */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="forecast-panel-grid">
        {/* Sliders Configuration Column */}
        <div className="lg:col-span-4 bg-[#122420] border border-[#285A48]/55 p-4 rounded-sm space-y-5 h-fit" id="forecast-config-sidebar">
          <h3 className="font-display font-medium text-xs text-[#B0E4CC] uppercase tracking-wider font-semibold border-b border-[#285A48]/30 pb-2 flex items-center gap-2">
            <Sliders className="w-4 h-4" />
            Hyperparameter Controls
          </h3>

          {/* Select trend */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase text-[#A7C3B7] tracking-wider">Select Analytics Domain</label>
            <select 
              value={selectedTrendId} 
              onChange={(e) => setSelectedTrendId(e.target.value)}
              className="w-full bg-[#091413] border border-[#285A48] p-2 text-xs text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC] font-mono rounded-sm"
              id="selected-trend-dropdown"
            >
              {trends.map(t => (
                <option key={t.id} value={t.id}>{t.title}</option>
              ))}
            </select>
          </div>

          {/* Choose model */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase text-[#A7C3B7] tracking-wider">Active Forecast Model</label>
            <select 
              value={modelType} 
              onChange={(e) => setModelType(e.target.value)}
              className="w-full bg-[#091413] border border-[#285A48] p-2 text-xs text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC] font-mono rounded-sm"
              id="model-type-dropdown"
            >
              <option value="Prophet (Additive)">Prophet (Additive Mode)</option>
              <option value="XGBoostRegressor">XGBoost Regression Estimator</option>
              <option value="LSTM RNN (TensorFlow)">LSTM Neural Recurrent Network</option>
            </select>
          </div>

          {/* Projection Days duration */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase text-[#A7C3B7] tracking-wider">Projection horizon</label>
            <div className="grid grid-cols-3 gap-2">
              {[7, 30, 90].map((d) => (
                <button
                  key={d}
                  onClick={() => setProjectionDays(d)}
                  className={`py-1.5 font-mono text-[10px] font-bold border rounded-sm outline-none cursor-pointer ${
                    projectionDays === d 
                      ? 'bg-[#285A48] text-[#B0E4CC] border-[#B0E4CC]' 
                      : 'bg-[#091413] text-[#A7C3B7] border-[#285A48]/40 hover:border-[#285A48]'
                  }`}
                >
                  {d} Days
                </button>
              ))}
            </div>
          </div>

          {/* Additive vs Multiplicative */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono uppercase text-[#A7C3B7] tracking-wider block">Seasonality Factor</label>
            <div className="flex gap-4">
              <label className="text-xs font-mono text-[#F5F7F6] flex items-center gap-1.5 cursor-pointer">
                <input 
                  type="radio" 
                  name="season_mode" 
                  checked={seasonalityMode === 'additive'} 
                  onChange={() => setSeasonalityMode('additive')}
                  className="accent-[#B0E4CC]" 
                />
                Additive
              </label>
              <label className="text-xs font-mono text-[#F5F7F6] flex items-center gap-1.5 cursor-pointer">
                <input 
                  type="radio" 
                  name="season_mode" 
                  checked={seasonalityMode === 'multiplicative'} 
                  onChange={() => setSeasonalityMode('multiplicative')}
                  className="accent-[#B0E4CC]" 
                />
                Multiplicative
              </label>
            </div>
          </div>

          {/* Confidence interval slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-mono uppercase text-[#A7C3B7]">
              <span>Confidence Threshold Bounds</span>
              <span className="text-[#B0E4CC] font-bold">{confidenceLevel}%</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[80, 90, 95].map((c) => (
                <button
                  key={c}
                  onClick={() => setConfidenceLevel(c)}
                  className={`py-1.5 font-mono text-[10px] font-bold border rounded-sm outline-none cursor-pointer ${
                    confidenceLevel === c 
                      ? 'bg-[#285A48] text-[#B0E4CC] border-[#B0E4CC]' 
                      : 'bg-[#091413] text-[#A7C3B7] border-[#285A48]/40 hover:border-[#285A48]'
                  }`}
                >
                  {c}% bounds
                </button>
              ))}
            </div>
          </div>

          {/* Recalculate solver */}
          <button
            onClick={handleRecalculate}
            disabled={isSimulating}
            className="w-full py-2.5 bg-[#B0E4CC] hover:bg-[#F5F7F6] text-[#091413] font-display font-medium text-xs text-center font-bold tracking-wider transition-all rounded-sm flex items-center justify-center gap-2"
            id="btn-recalculate-forecast"
          >
            {isSimulating ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Refitting Matrix...
              </>
            ) : (
              'Refit Prediction Parameters'
            )}
          </button>
        </div>

        {/* View Graph Column (8 cols) */}
        <div className="lg:col-span-8 space-y-6" id="forecast-results-panel">
          {/* Top predictive metadata telemetry card */}
          <div className="bg-[#122420] border border-[#285A48]/50 p-4 rounded-sm flex justify-between items-center" id="forecast-summary-headers">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#A7C3B7]">Primary Trajectory Summary</span>
              <h4 className="font-display font-bold text-lg text-[#F5F7F6] mt-0.5">{activeTrend?.title}</h4>
            </div>
            <div className="text-right font-mono">
              <span className="text-[10px] text-[#A7C3B7] block leading-none">FORECAST ACCURACY SCORE</span>
              <strong className="text-[#B0E4CC] text-lg font-bold">95.6% MAPE</strong>
            </div>
          </div>

          {/* Unified curve graph */}
          {renderForecastingChart()}

          {/* Model comparisons block */}
          <div className="bg-[#122420] border border-[#285A48]/50 p-5 rounded-sm" id="forecast-model-comparison-card">
            <h4 className="font-display font-bold text-sm text-[#F5F7F6] mb-3 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#B0E4CC]" />
              Model Architectures Evaluation
            </h4>
            
            <div className="space-y-3">
              {FORECAST_MODELS_COMPARE.map((model, idx) => (
                <div key={idx} className="bg-[#091413]/55 border border-[#285A48]/40 p-3 rounded-sm text-xs font-mono grid grid-cols-1 md:grid-cols-4 gap-2 items-center">
                  <div className="text-[#B0E4CC] font-bold">{model.name}</div>
                  <div className="text-[#F5F7F6]"><span className="text-[#A7C3B7]">Accuracy:</span> {model.accuracy}</div>
                  <div className="text-[#F5F7F6]"><span className="text-[#A7C3B7]">Compile Time:</span> {model.training}</div>
                  <div className="text-[#A7C3B7] leading-tight text-[11px]">{model.fit}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
