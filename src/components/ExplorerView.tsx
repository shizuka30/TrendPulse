import React, { useState } from 'react';
import { TrendItem, CategoryType, PlatformType, SentimentType } from '../types';
import { Search, Filter, Sparkles, Sliders, Volume2, TrendingUp, Compass, Calendar, Check, ExternalLink, RefreshCw } from 'lucide-react';

interface ExplorerViewProps {
  trends: TrendItem[];
  selectedTrend: TrendItem | null;
  onSelectTrend: (trend: TrendItem | null) => void;
}

export default function ExplorerView({ trends, selectedTrend, onSelectTrend }: ExplorerViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [selectedSentiment, setSelectedSentiment] = useState<string>('all');
  const [minGrowth, setMinGrowth] = useState<number>(0);

  // Available filters arrays
  const categories: (CategoryType | 'all')[] = ['all', 'AI & Tech', 'Lifestyle', 'Design & Creative', 'Business & Finance', 'Entertainment', 'Health & Science'];
  const platforms: (PlatformType | 'all')[] = ['all', 'instagram', 'pinterest', 'x', 'reddit', 'youtube', 'news'];
  const sentiments: (SentimentType | 'all')[] = ['all', 'positive', 'neutral', 'negative'];

  // Apply filtering logic
  const filteredTrends = trends.filter(trend => {
    const matchesSearch = trend.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          trend.keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          trend.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || trend.category === selectedCategory;
    const matchesPlatform = selectedPlatform === 'all' || trend.platforms.includes(selectedPlatform as PlatformType);
    const matchesSentiment = selectedSentiment === 'all' || trend.sentiment === selectedSentiment;
    const matchesGrowth = trend.growthRate >= minGrowth;

    return matchesSearch && matchesCategory && matchesPlatform && matchesSentiment && matchesGrowth;
  });

  // Calculate coordinates for a custom trend-specific SVG graph in the preview panel
  const renderTrendMiniChart = (item: TrendItem) => {
    const h = 100;
    const w = 320;
    const vals = item.timeSeriesData.map(v => v.mentions);
    const mxVal = Math.max(...vals) * 1.05;
    const mnVal = Math.min(...vals) * 0.95;
    const rng = mxVal - mnVal || 1;

    const coordinates = item.timeSeriesData.map((pt, i) => {
      const x = (i / (item.timeSeriesData.length - 1)) * w;
      const y = h - ((pt.mentions - mnVal) / rng) * h;
      return { x, y };
    });

    const pathStr = coordinates.reduce((acc, c, i) => {
      return acc + `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`;
    }, '');

    const areaPathStr = pathStr ? pathStr + ` L ${w} ${h} L 0 ${h} Z` : '';

    return (
      <div className="bg-[#091413]/70 border border-[#285A48]/50 p-2 rounded-sm mt-3 relative" id={`mini-chart-${item.id}`}>
        <div className="text-[9px] font-mono text-[#408A71] absolute top-1 right-2">Volume History</div>
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-24 overflow-visible">
          <path d={areaPathStr} fill="#285A48" fillOpacity="0.25" />
          <path d={pathStr} fill="none" stroke="#B0E4CC" strokeWidth="1.5" />
          {coordinates.map((pt, i) => (
            <circle key={i} cx={pt.x} cy={pt.y} r="2.5" className="fill-[#091413] stroke-[#B0E4CC] stroke-1" />
          ))}
        </svg>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="explorer-view-wrapper">
      {/* Filtering sidebar (3 cols on large) */}
      <div className="lg:col-span-4 bg-[#122420] border border-[#285A48]/50 p-4 rounded-sm space-y-5 h-fit" id="explorer-filters-card">
        <h3 className="font-display font-bold text-sm text-[#F5F7F6] flex items-center gap-2 pb-2 border-b border-[#285A48]/30">
          <Sliders className="w-4 h-4 text-[#B0E4CC]" />
          Trend Filtration Engine
        </h3>

        {/* Text Search */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono uppercase text-[#A7C3B7] tracking-wider">Search Keywords / Title</label>
          <div className="relative">
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="e.g. 'Veo', 'Chrome', 'Lion'..."
              className="w-full bg-[#091413] border border-[#285A48] px-3 py-2 text-xs text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC] font-mono placeholder-[#408A71] rounded-sm"
              id="search-input"
            />
            <Search className="w-4 h-4 text-[#408A71] absolute right-3 top-2 pointer-events-none" />
          </div>
        </div>

        {/* Category selector */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono uppercase text-[#A7C3B7] tracking-wider">Filtered Category</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-[#091413] border border-[#285A48] p-2 text-xs text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC] font-mono rounded-sm"
            id="category-dropdown"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat === 'all' ? 'All Core Domains' : cat}</option>
            ))}
          </select>
        </div>

        {/* Platform selector */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono uppercase text-[#A7C3B7] tracking-wider">Active Channel source</label>
          <select 
            value={selectedPlatform} 
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="w-full bg-[#091413] border border-[#285A48] p-2 text-xs text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC] font-mono rounded-sm"
            id="platform-dropdown"
          >
            {platforms.map((plat) => (
              <option key={plat} value={plat}>{plat === 'all' ? 'All Platforms' : plat.toUpperCase()}</option>
            ))}
          </select>
        </div>

        {/* Sentiment selector */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono uppercase text-[#A7C3B7] tracking-wider font-semibold">DistilBERT Polarities</label>
          <select 
            value={selectedSentiment} 
            onChange={(e) => setSelectedSentiment(e.target.value)}
            className="w-full bg-[#091413] border border-[#285A48] p-2 text-xs text-[#F5F7F6] focus:outline-none focus:border-[#B0E4CC] font-mono rounded-sm"
            id="sentiment-dropdown"
          >
            {sentiments.map((s) => (
              <option key={s} value={s}>{s === 'all' ? 'All Sentiments' : s.toUpperCase()}</option>
            ))}
          </select>
        </div>

        {/* Minimum growth slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[10px] font-mono uppercase text-[#A7C3B7]">
            <span>Minimum Growth Index</span>
            <span className="text-[#B0E4CC] font-bold">+{minGrowth}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="200" 
            step="10" 
            value={minGrowth} 
            onChange={(e) => setMinGrowth(Number(e.target.value))}
            className="w-full accent-[#B0E4CC] bg-[#091413] h-1.5 cursor-pointer rounded-lg border border-[#285A48]"
            id="growth-slider"
          />
        </div>

        <button 
          onClick={() => {
            setSearchTerm('');
            setSelectedCategory('all');
            setSelectedPlatform('all');
            setSelectedSentiment('all');
            setMinGrowth(0);
          }}
          className="w-full py-2 bg-[#285A48]/50 hover:bg-[#285A48] text-[#F5F7F6] border border-[#B0E4CC]/20 font-mono text-xs text-center font-bold tracking-wider transition-colors rounded-sm"
          id="btn-filters-reset"
        >
          Reset Filters Parameters
        </button>
      </div>

      {/* Main trends matches (8 cols) */}
      <div className="lg:col-span-8 space-y-4" id="explorer-results-block">
        <div className="flex justify-between items-center bg-[#122420] border border-[#285A48]/50 p-3 rounded-sm font-mono text-xs">
          <span className="text-[#A7C3B7]">Filtered Results Engine: <strong className="text-[#B0E4CC]">{filteredTrends.length}</strong> active matches found</span>
          <span className="text-[10px] text-[#408A71] flex items-center gap-1"><RefreshCw className="w-3 h-3 animate-spin" /> Live Indexes</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredTrends.map(item => {
            const isSelected = selectedTrend?.id === item.id;
            return (
              <div 
                key={item.id}
                onClick={() => onSelectTrend(isSelected ? null : item)}
                className={`border bg-[#122420]/80 p-5 rounded-sm transition-all cursor-pointer ${
                  isSelected ? 'border-[#B0E4CC] bg-[#122420] ring-1 ring-[#B0E4CC]' : 'border-[#285A48]/50 hover:border-[#285A48]'
                }`}
                id={`trend-row-${item.id}`}
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono bg-[#285A48] text-[#B0E4CC] px-2 py-0.5 border border-[#B0E4CC]/20 rounded-sm">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono text-[#A7C3B7]">
                      Score: <strong className="text-[#B0E4CC]">{item.trendScore}</strong>
                    </span>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-xs font-mono text-[#A7C3B7]">Growth</span>
                    <span className="text-sm font-mono text-emerald-400 font-bold">+{item.growthRate}%</span>
                  </div>
                </div>

                <h4 className="font-display text-lg font-bold text-[#F5F7F6] mb-1">{item.title}</h4>
                <p className="text-xs text-[#A7C3B7] mb-3 leading-relaxed">{item.tagline}</p>

                {/* Keywords tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {item.keywords.map((kw, idx) => (
                    <span key={idx} className="bg-[#091413] border border-[#285A48] px-2 py-0.5 text-[10px] text-[#A7C3B7] rounded-sm font-mono">
                      #{kw.replace(/\s+/g, '')}
                    </span>
                  ))}
                </div>

                {/* Split preview details under active list items */}
                {isSelected && (
                  <div className="border-t border-[#285A48] pt-4 mt-4 space-y-4 text-xs font-mono animate-fadeIn" id={`expanded-info-${item.id}`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="text-[#A7C3B7] uppercase text-[10px] tracking-wider border-b border-[#285A48]/30 pb-1">Context Analysis</div>
                        <p className="text-[#F5F7F6] font-sans leading-relaxed text-xs">{item.description}</p>
                        <div className="mt-2 text-[10px]">
                          <span className="text-[#A7C3B7]">Early Signals:</span> <span className="text-[#B0E4CC]">{item.earlySignalSource}</span>
                        </div>
                      </div>

                      <div className="space-y-2 bg-[#091413]/40 p-3 border border-[#285A48]/30 rounded-sm">
                        <div className="text-[#A7C3B7] uppercase text-[10px] tracking-wider border-b border-[#285A48]/30 pb-1">Cluster Parameters</div>
                        <div><span className="text-[#A7C3B7]">Assigned Cluster:</span> <span className="text-[#B0E4CC]">{item.clusterName}</span></div>
                        <div><span className="text-[#A7C3B7]">Viral Format Blueprint:</span> <span className="text-[#B0E4CC] text-xs h-fit block">{item.viralFormat}</span></div>
                        <div className="flex items-center gap-1 flex-wrap mt-1">
                          <span className="text-[#A7C3B7] text-[10px]">Pioneering Creators:</span>
                          {item.relatedCreators.map((cr, idx) => (
                            <span key={idx} className="text-[#B0E4CC] bg-[#122420] px-1 rounded-sm border border-[#285A48] text-[9.5px]">{cr}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Historical specific plot */}
                    <div>
                      <div className="text-[#A7C3B7] uppercase text-[10px] tracking-wider mb-2">Statistical Volume Trend Plot</div>
                      {renderTrendMiniChart(item)}
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-[#A7C3B7] pt-2">
                      <span>Forecasting Reliability Bound: <strong className="text-[#B0E4CC]">{item.confidenceInterval}%</strong></span>
                      <div className="flex gap-2">
                        {item.platforms.map(p => (
                          <span key={p} className="bg-[#285A48]/40 border border-[#285A48] px-1.5 text-[9px] rounded-sm uppercase tracking-wider">{p}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredTrends.length === 0 && (
            <div className="bg-[#122420]/50 border border-[#285A48]/40 rounded-sm p-12 text-center" id="empty-explorer-state">
              <Compass className="w-12 h-12 text-[#408A71] mx-auto mb-4" />
              <h5 className="font-display font-bold text-sm text-[#F5F7F6]">Zero Matching Trends Found</h5>
              <p className="text-xs text-[#A7C3B7] mt-1">Loosen your filtration criteria or reset parameters to explore all core topics.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
