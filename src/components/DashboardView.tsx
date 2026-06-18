import React, { useState } from 'react';
import { TrendItem } from '../types';
import { TrendingUp, BarChart3, AlertCircle, ShoppingBag, Eye, Percent, ArrowUpRight, Smile, Minus, Frown } from 'lucide-react';

interface DashboardViewProps {
  trends: TrendItem[];
  onSelectTrend: (trend: TrendItem) => void;
  onNavigateTab: (tab: string) => void;
}

export default function DashboardView({ trends, onSelectTrend, onNavigateTab }: DashboardViewProps) {
  const [hoveredDataPoint, setHoveredDataPoint] = useState<{ x: number, y: number, date: string, mentions: number } | null>(null);

  // Calculate high quality stats from actual trends DB
  const totalVolume = trends.reduce((sum, item) => sum + item.volume, 0);
  const avgVelocity = Math.round(trends.reduce((sum, item) => sum + item.velocity, 0) / trends.length);
  const avgGrowth = Math.round(trends.reduce((sum, item) => sum + item.growthRate, 0) / trends.length);
  
  // Simulated high accuracy index (Prophet MLOps average accuracy)
  const forecastAccuracyPct = 95.6;

  // Let's create an aggregated 14-days timeseries points by merging all trend item's data points
  const aggregatedTimeSeries: { date: string; mentions: number }[] = [];
  if (trends.length > 0) {
    const datesCount = trends[0].timeSeriesData.length;
    for (let i = 0; i < datesCount; i++) {
      const date = trends[0].timeSeriesData[i].date;
      let totalMentionsForDate = 0;
      trends.forEach(trend => {
        if (trend.timeSeriesData[i]) {
          totalMentionsForDate += trend.timeSeriesData[i].mentions;
        }
      });
      aggregatedTimeSeries.push({
        date,
        mentions: totalMentionsForDate
      });
    }
  }

  // To build a pure SVG area chart for 14-day aggregate volume
  const chartHeight = 160;
  const chartWidth = 500;
  const maxMentions = Math.max(...aggregatedTimeSeries.map(d => d.mentions)) * 1.1;
  const minMentions = Math.min(...aggregatedTimeSeries.map(d => d.mentions)) * 0.9;
  const volumeRange = maxMentions - minMentions;

  const points = aggregatedTimeSeries.map((point, index) => {
    const x = (index / (aggregatedTimeSeries.length - 1)) * chartWidth;
    const y = chartHeight - ((point.mentions - minMentions) / volumeRange) * chartHeight;
    return { x, y, date: point.date, mentions: point.mentions };
  });

  const svgPathString = points.reduce((acc, p, i) => {
    return acc + `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`;
  }, '');

  const svgAreaPathString = svgPathString 
    ? svgPathString + ` L ${chartWidth} ${chartHeight} L 0 ${chartHeight} Z`
    : '';

  return (
    <div className="space-y-6" id="dashboard-view-wrapper">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#285A48]/30 pb-4" id="db-header-block">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F5F7F6]" id="db-main-heading">Overview Terminal</h2>
          <p className="text-xs text-[#A7C3B7] mt-1">Real-time indicators across visual culture models, adapted NLP topics and neural forecast curves.</p>
        </div>
        <div className="flex items-center gap-2 mt-3 sm:mt-0 bg-[#285A48]/20 border border-[#285A48]/40 px-3 py-1.5 text-xs text-[#B0E4CC] font-mono" id="db-status-badge">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span>PIPELINES SYNCHRONIZED (UTC 2026-06-18)</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="kpi-grid">
        {/* Card 1: Total Volume */}
        <div className="bg-[#122420] border border-[#285A48]/50 p-4 rounded-sm flex flex-col justify-between" id="kpi-total-volume">
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-mono uppercase text-[#A7C3B7] tracking-wider font-semibold">Aggregate Mentions Volume</span>
            <span className="text-[#B0E4CC] bg-[#285A48]/50 p-1.5 rounded-sm"><BarChart3 className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-display font-medium text-[#F5F7F6]">{(totalVolume).toLocaleString()}</h3>
            <p className="text-[11px] text-[#A7C3B7] mt-1 flex items-center gap-1">
              <span className="text-[#B0E4CC] font-bold">+{avgGrowth}%</span> cumulative velocity trigger
            </p>
          </div>
        </div>

        {/* Card 2: Average Velocity */}
        <div className="bg-[#122420] border border-[#285A48]/50 p-4 rounded-sm flex flex-col justify-between" id="kpi-avg-velocity">
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-mono uppercase text-[#A7C3B7] tracking-wider font-semibold">Mean Velocity Index</span>
            <span className="text-[#B0E4CC] bg-[#285A48]/50 p-1.5 rounded-sm"><TrendingUp className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-display font-medium text-[#F5F7F6]">{avgVelocity}<span className="text-sm text-[#A7C3B7]"> /100</span></h3>
            <p className="text-[11px] text-[#A7C3B7] mt-1 flex items-center gap-1">
              <span className="text-[#B0E4CC] font-bold">Accelerating</span> momentum score ratio
            </p>
          </div>
        </div>

        {/* Card 3: Forecast Accuracy */}
        <div className="bg-[#122420] border border-[#285A48]/50 p-4 rounded-sm flex flex-col justify-between" id="kpi-forecast-accuracy">
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-mono uppercase text-[#A7C3B7] tracking-wider font-semibold">Forecast Accuracy</span>
            <span className="text-[#B0E4CC] bg-[#285A48]/50 p-1.5 rounded-sm"><Percent className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-display font-medium text-[#F5F7F6]">{forecastAccuracyPct}%</h3>
            <p className="text-[11px] text-[#A7C3B7] mt-1 flex items-center gap-1">
              Based on Facebook Prophet model parameters
            </p>
          </div>
        </div>

        {/* Card 4: Active Clusters */}
        <div className="bg-[#122420] border border-[#285A48]/50 p-4 rounded-sm flex flex-col justify-between" id="kpi-active-clusters">
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-mono uppercase text-[#A7C3B7] tracking-wider font-semibold">Discovered Topics</span>
            <span className="text-[#B0E4CC] bg-[#285A48]/50 p-1.5 rounded-sm"><Eye className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-display font-medium text-[#F5F7F6]">{trends.length}</h3>
            <p className="text-[11px] text-[#A7C3B7] mt-1 flex items-center gap-1">
              High-density clusters via HDBSCAN
            </p>
          </div>
        </div>
      </div>

      {/* Main Graphs Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="db-visualizations-block">
        {/* Core Timeseries Curve */}
        <div className="bg-[#122420] border border-[#285A48]/50 p-5 rounded-sm lg:col-span-8 flex flex-col justify-between" id="db-aggregate-chart-container">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-display font-bold text-sm text-[#F5F7F6]">Aggregated Trend Mentions Tracker</h4>
              <span className="text-xs font-mono text-[#A7C3B7]">Last 14 Days</span>
            </div>
            
            {/* Custom SVG graph with tooltip tracker */}
            <div className="relative mt-2 p-2 bg-[#091413]/50 border border-[#285A48]/40 rounded-sm">
              <div className="absolute top-2 left-2 text-[10px] font-mono text-[#408A71]">
                MAX: {Math.floor(maxMentions).toLocaleString()} mentions
              </div>
              <div className="absolute bottom-2 left-2 text-[10px] font-mono text-[#408A71]">
                MIN: {Math.floor(minMentions).toLocaleString()} mentions
              </div>
              <svg 
                viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
                className="w-full h-40 overflow-visible"
              >
                {/* Horizontal reference lines */}
                <line x1="0" y1={chartHeight * 0.25} x2={chartWidth} y2={chartHeight * 0.25} stroke="#285A48" strokeWidth="0.5" strokeDasharray="3,3" />
                <line x1="0" y1={chartHeight * 0.5} x2={chartWidth} y2={chartHeight * 0.5} stroke="#285A48" strokeWidth="0.5" strokeDasharray="3,3" />
                <line x1="0" y1={chartHeight * 0.75} x2={chartWidth} y2={chartHeight * 0.75} stroke="#285A48" strokeWidth="0.5" strokeDasharray="3,3" />

                {/* Shaded Area fill */}
                <path d={svgAreaPathString} fill="#285A48" fillOpacity="0.2" />
                
                {/* Line Path */}
                <path d={svgPathString} fill="none" stroke="#B0E4CC" strokeWidth="2" strokeLinecap="round" />

                {/* Vertical guides and hover interactive nodes */}
                {points.map((p, index) => {
                  const isHovered = hoveredDataPoint && hoveredDataPoint.date === p.date;
                  return (
                    <g key={index}>
                      <circle 
                        cx={p.x} 
                        cy={p.y} 
                        r={isHovered ? 6 : 3} 
                        className="fill-[#091413] stroke-[#B0E4CC] stroke-2 cursor-pointer transition-all"
                        onMouseEnter={() => setHoveredDataPoint(p)}
                        onMouseLeave={() => setHoveredDataPoint(null)}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Tooltip Overlay */}
              {hoveredDataPoint && (
                <div className="absolute top-2 right-2 bg-[#285A48] border border-[#B0E4CC]/40 p-2 font-mono text-[10px] text-[#F5F7F6] rounded-sm z-10 shadow-lg">
                  <div>Date: {hoveredDataPoint.date}</div>
                  <div>Volume: <span className="text-[#B0E4CC]">{hoveredDataPoint.mentions.toLocaleString()}</span></div>
                </div>
              )}
            </div>
            
            <div className="flex justify-between font-mono text-[10px] text-[#A7C3B7] mt-3 px-1">
              <span>{aggregatedTimeSeries[0]?.date}</span>
              <span>{aggregatedTimeSeries[Math.floor(aggregatedTimeSeries.length / 2)]?.date}</span>
              <span>{aggregatedTimeSeries[aggregatedTimeSeries.length - 1]?.date}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#285A48]/30 flex justify-between items-center text-xs text-[#A7C3B7]" id="chart-disclaimer-info">
            <span>Aggregating signal counts across 6 platforms inside core db index.</span>
            <button 
              onClick={() => onNavigateTab('insights')} 
              className="text-[#B0E4CC] hover:underline font-bold text-xs"
            >
              Analyze by Platform →
            </button>
          </div>
        </div>

        {/* Sentiment breakdown widget */}
        <div className="bg-[#122420] border border-[#285A48]/50 p-5 rounded-sm lg:col-span-4 flex flex-col justify-between" id="sentiment-widget">
          <div>
            <h4 className="font-display font-bold text-sm text-[#F5F7F6] mb-4">Cross-Trend Polarity Distribution</h4>
            <div className="space-y-6">
              {/* Positive Index */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="flex items-center gap-1"><Smile className="w-3.5 h-3.5 text-emerald-400" /> Positive Expressions</span>
                  <span className="text-[#B0E4CC]">64.8%</span>
                </div>
                <div className="w-full bg-[#091413] h-2 border border-[#285A48] rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full" style={{ width: '64.8%' }}></div>
                </div>
              </div>

              {/* Neutral Index */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="flex items-center gap-1"><Minus className="w-3.5 h-3.5 text-yellow-500" /> Neutral Sentiment</span>
                  <span className="text-[#B0E4CC]">29.2%</span>
                </div>
                <div className="w-full bg-[#091413] h-2 border border-[#285A48] rounded-full overflow-hidden">
                  <div className="bg-yellow-500 h-full" style={{ width: '29.2%' }}></div>
                </div>
              </div>

              {/* Negative Index */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="flex items-center gap-1"><Frown className="w-3.5 h-3.5 text-red-500" /> Negative Backlash</span>
                  <span className="text-[#B0E4CC]">6.0%</span>
                </div>
                <div className="w-full bg-[#091413] h-2 border border-[#285A48] rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full" style={{ width: '6.0%' }}></div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-[#285A48]/30 text-[11px] text-[#A7C3B7] leading-relaxed">
            DistilBERT text classifier scores over 120,000 lemmatized keywords indicate robust market validation with low volatility backlash signals.
          </div>
        </div>
      </div>

      {/* High Volume Emerging Insights */}
      <div className="bg-[#122420] border border-[#285A48]/50 p-5 rounded-sm" id="dashboard-high-volume-list">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h4 className="font-display font-bold text-sm text-[#F5F7F6]">High-Velocity Signals Feed</h4>
            <p className="text-[11px] text-[#A7C3B7] mt-0.5">Top performing clusters flagged by automatic velocity scoring algorithms.</p>
          </div>
          <button 
            onClick={() => onNavigateTab('explorer')}
            className="text-xs text-[#B0E4CC] border border-[#285A48] hover:bg-[#285A48] px-3 py-1.5 transition-colors font-mono"
            id="db-btn-explorer-redirect"
          >
            Launch Trend Explorer
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs rounded-sm overflow-hidden" id="dashboard-table">
            <thead>
              <tr className="bg-[#091413] text-[#A7C3B7] border-b border-[#285A48]/50">
                <th className="p-3">Trend Concept</th>
                <th className="p-3">Primary Category</th>
                <th className="p-3 text-right">Raw Volume</th>
                <th className="p-3 text-right">Growth Index</th>
                <th className="p-3 text-right">TrendScore</th>
                <th className="p-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#285A48]/20">
              {trends.map((item) => (
                <tr 
                  key={item.id} 
                  className="hover:bg-[#285A48]/20 transition-colors cursor-pointer group"
                  onClick={() => onSelectTrend(item)}
                >
                  <td className="p-3 font-display font-medium text-[#F5F7F6] group-hover:text-[#B0E4CC] transition-colors">
                    <div className="flex items-center gap-2">
                      <span>{item.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#B0E4CC]" />
                    </div>
                  </td>
                  <td className="p-3 text-[#A7C3B7]">{item.category}</td>
                  <td className="p-3 text-right text-[#F5F7F6]">{(item.volume).toLocaleString()}</td>
                  <td className="p-3 text-right text-emerald-400 font-bold">+{item.growthRate}%</td>
                  <td className="p-3 text-right text-[#B0E4CC] font-bold">{item.trendScore}</td>
                  <td className="p-3 text-center">
                    <span className="px-2 py-0.5 text-[10px] bg-[#285A48] text-[#B0E4CC] border border-[#B0E4CC]/20 rounded-sm">
                      ACTIVE
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
