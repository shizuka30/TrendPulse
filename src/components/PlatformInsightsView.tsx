import React, { useState } from 'react';
import { TrendItem, PlatformType } from '../types';
import { Radio, Heart, MessageSquare, RefreshCw, Send, Sparkles, TrendingUp, Cpu, Award } from 'lucide-react';

interface PlatformInsightsViewProps {
  trends: TrendItem[];
  onSelectTrend: (trend: TrendItem) => void;
}

export default function PlatformInsightsView({ trends, onSelectTrend }: PlatformInsightsViewProps) {
  const [activePlatform, setActivePlatform] = useState<PlatformType>('instagram');

  // Static meta telemetry indexes per platform to look highly sophisticated like Datadog
  const platformMeta: Record<PlatformType, {
    engagementTitle: string;
    engagementMetric: string;
    avgSentimentIndex: string;
    growthVector: string;
    ingestionRate: string;
    platformFocus: string;
    iconColor: string;
  }> = {
    instagram: {
      engagementTitle: 'Avg Reels Video Retention',
      engagementMetric: '78.2% duration',
      avgSentimentIndex: '+0.48 positive',
      growthVector: 'Reels split filters',
      ingestionRate: '2,500 reels/hr',
      platformFocus: 'Short-form visual media and viral audio patterns',
      iconColor: 'text-pink-400'
    },
    pinterest: {
      engagementTitle: 'Board Pin-Save Velocity',
      engagementMetric: '+142% saving delta',
      avgSentimentIndex: '+0.62 positive',
      growthVector: 'Sleek Aesthetic curation',
      ingestionRate: '1,800 Pins/hr',
      platformFocus: 'Lifestyle aspirations, interior design, and visual mockups',
      iconColor: 'text-red-500'
    },
    x: {
      engagementTitle: 'Viral Retweet Expansion Ratio',
      engagementMetric: '5.2x amplify',
      avgSentimentIndex: '+0.11 positive',
      growthVector: 'Technologist threads',
      ingestionRate: '8,400 Tweets/hr',
      platformFocus: 'Venture Capital updates, dev releases, and breaking topics',
      iconColor: 'text-[#B0E4CC]'
    },
    reddit: {
      engagementTitle: 'Subreddit Subscription Delta',
      engagementMetric: '3.4% daily active',
      avgSentimentIndex: '+0.25 positive',
      growthVector: 'r/tech r/wellness r/design',
      ingestionRate: '6,200 Comments/hr',
      platformFocus: 'Deep niche community feedback, long-tail technical rants',
      iconColor: 'text-orange-500'
    },
    youtube: {
      engagementTitle: 'Creator Channel Growth Bounds',
      engagementMetric: '+88.1% views velocity',
      avgSentimentIndex: '+0.38 positive',
      growthVector: 'Aesthetic tutorial splits',
      ingestionRate: '950 uploads/hr',
      platformFocus: 'Long-form education, breakdown screencasts, and reviews',
      iconColor: 'text-rose-500'
    },
    news: {
      engagementTitle: 'Press Syndicate Distribution',
      engagementMetric: '24 editorial nodes',
      avgSentimentIndex: '+0.15 neutral',
      growthVector: 'TechCrunch & VentureBeat syndication',
      ingestionRate: '1,200 articles/hr',
      platformFocus: 'Startup launches, fundraising reports, patent filings',
      iconColor: 'text-[#F5F7F6]'
    }
  };

  // Filter trends active on the current platform
  const platformTrends = trends.filter(trend => trend.platforms.includes(activePlatform));

  // Platform list layout
  const platformsList: { id: PlatformType; label: string }[] = [
    { id: 'instagram', label: 'Instagram' },
    { id: 'pinterest', label: 'Pinterest' },
    { id: 'x', label: 'X (Twitter)' },
    { id: 'reddit', label: 'Reddit' },
    { id: 'youtube', label: 'YouTube' },
    { id: 'news', label: 'News Articles' }
  ];

  return (
    <div className="space-y-6" id="platform-insights-view-wrapper">
      {/* Title block */}
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F5F7F6]" id="pi-heading">Platform Intelligence Core</h2>
        <p className="text-xs text-[#A7C3B7] mt-1">Granular channels telemetry capturing platform-specific focus and engagement rate behaviors.</p>
      </div>

      {/* Platforms selector bar */}
      <div className="flex flex-wrap gap-2 border-b border-[#285A48]/30 pb-3" id="platform-tab-selectors">
        {platformsList.map((p) => {
          const isActive = activePlatform === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setActivePlatform(p.id)}
              className={`px-4 py-2 font-display text-xs font-bold transition-all border rounded-sm outline-none cursor-pointer ${
                isActive 
                  ? 'bg-[#285A48] text-[#B0E4CC] border-[#B0E4CC]' 
                  : 'bg-[#122420]/50 text-[#A7C3B7] border-[#285A48]/55 hover:border-[#285A48] hover:text-[#F5F7F6]'
              }`}
              id={`tab-select-${p.id}`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Platform Telemetry Grid (Bloomberg layout) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="platform-telemetry-grid">
        <div className="bg-[#122420] border border-[#285A48]/50 p-4 rounded-sm font-mono text-xs">
          <div className="text-[#A7C3B7] uppercase font-bold text-[10px] tracking-wider mb-2">Ingestion Bandwidth</div>
          <div className="text-xl font-bold text-[#F5F7F6] flex items-center gap-1.5">
            <RefreshCw className="w-4 h-4 text-emerald-400 animate-spin" />
            {platformMeta[activePlatform].ingestionRate}
          </div>
          <div className="text-[10px] text-[#408A71] mt-1">Live buffer queue pipeline metrics</div>
        </div>

        <div className="bg-[#122420] border border-[#285A48]/50 p-4 rounded-sm font-mono text-xs">
          <div className="text-[#A7C3B7] uppercase font-bold text-[10px] tracking-wider mb-2">{platformMeta[activePlatform].engagementTitle}</div>
          <div className="text-xl font-bold text-[#B0E4CC]">{platformMeta[activePlatform].engagementMetric}</div>
          <div className="text-[10px] text-[#408A71] mt-1">Target community validation index</div>
        </div>

        <div className="bg-[#122420] border border-[#285A48]/50 p-4 rounded-sm font-mono text-xs">
          <div className="text-[#A7C3B7] uppercase font-bold text-[10px] tracking-wider mb-2">DistilBERT Sentiments Ratio</div>
          <div className="text-xl font-bold text-[#F5F7F6]">{platformMeta[activePlatform].avgSentimentIndex}</div>
          <div className="text-[10px] text-[#408A71] mt-1">Positive weighted polarity bounds</div>
        </div>
      </div>

      {/* Platform Core focus box */}
      <div className="bg-[#122420] border border-[#285A48]/55 p-4 rounded-sm" id="platform-description-card">
        <h4 className="font-display font-medium text-xs text-[#B0E4CC] uppercase tracking-wider mb-1 font-semibold">Audited Platform Vector</h4>
        <p className="text-xs text-[#F5F7F6]">{platformMeta[activePlatform].platformFocus}</p>
      </div>

      {/* Filtered items from selected platform */}
      <div className="space-y-4" id="platform-trends-block">
        <h4 className="font-display text-sm font-bold text-[#F5F7F6]">Active Trends on {activePlatform.toUpperCase()}</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {platformTrends.map(item => (
            <div 
              key={item.id}
              onClick={() => onSelectTrend(item)}
              className="bg-[#122420]/80 border border-[#285A48]/60 p-5 rounded-sm hover:border-[#B0E4CC] cursor-pointer group transition-all"
              id={`platform-trend-box-${item.id}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-mono bg-[#091413] border border-[#285A48] text-[#B0E4CC] px-2 py-0.5 rounded-sm">
                  {item.category}
                </span>
                <span className="text-xs font-mono text-emerald-400 font-bold">+{item.growthRate}% M/M</span>
              </div>

              <h5 className="font-display font-bold text-base text-[#F5F7F6] group-hover:text-[#B0E4CC] transition-colors mb-1">
                {item.title}
              </h5>
              <p className="text-xs text-[#A7C3B7] h-12 line-clamp-2 leading-relaxed mb-4">{item.tagline}</p>

              <div className="border-t border-[#285A48]/30 pt-3 flex items-center justify-between text-[11px] text-[#A7C3B7] font-mono">
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-[#B0E4CC]" /> Score: <strong className="text-[#F5F7F6]">{item.trendScore}</strong>
                </span>
                <span className="text-[#408A71]">Click to expand analytics</span>
              </div>
            </div>
          ))}

          {platformTrends.length === 0 && (
            <div className="bg-[#122420]/30 border border-[#285A48]/30 p-12 text-center col-span-2">
              <Award className="w-12 h-12 text-[#285A48] mx-auto mb-2" />
              <div className="text-xs font-mono text-[#A7C3B7]">No specific high priority trends registered on this channel yet.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
