import React, { useState } from 'react';
import { TrendItem } from '../types';
import { FileText, Download, Calendar, Check, Copy, Radio, Sparkles } from 'lucide-react';

interface ReportsCenterViewProps {
  trends: TrendItem[];
}

export default function ReportsCenterView({ trends }: ReportsCenterViewProps) {
  const [activeReportType, setActiveReportType] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [copied, setCopied] = useState<boolean>(false);

  // Generate dynamic summaries based on actual trends inside the array
  const topTrend = trends.sort((a, b) => b.trendScore - a.trendScore)[0];
  const lowestTrend = trends.sort((a, b) => a.trendScore - b.trendScore)[0];

  const reportData = {
    daily: {
      id: 'REP-2026-170',
      title: 'Daily Social Intelligence Pulse — June 18, 2026',
      subtitle: 'Raw insights scraped over 120,000 multi-platform social objects.',
      summary: `Our natural language models scanned social platforms to isolate early velocity markers. The high-relevance focus point today revolves around "${topTrend?.title || 'Generative Creative Pipelines'}", asserting an exceptional growth rate of +${topTrend?.growthRate || 185}% M/M. Sentiments distribution levels remain structurally optimistic (+0.48 positive index bounds). Recyclable bio-infrastructure packaging trends are climbing steadily in European segments.`,
      tableCsv: `Rank,Trend Title,Domain Category,Growth Rate,TrendScore\n1,${topTrend?.title},${topTrend?.category},+${topTrend?.growthRate}%,${topTrend?.trendScore}\n2,Zero-Waste Fungi Packaging,Lifestyle,+112%,82\n3,Adaptogen Wellness,Health,+96%,78\n4,${lowestTrend?.title},${lowestTrend?.category},+${lowestTrend?.growthRate}%,${lowestTrend?.trendScore}`,
      metadata: {
        runsTracked: 45,
        confidenceLevel: '95%',
        processedWords: '4,892,400 parsed segments'
      }
    },
    weekly: {
      id: 'REP-WEEKLY-W24',
      title: 'Weekly Sentiment Trajectory & Forecasting — Week 24, 2026',
      subtitle: 'Aggregate time-series models (Prophet/Holt-Winters math outputs).',
      summary: `Reviewing Week 24 performance bounds: Cross-channel ingestion pipelines completed 7 full scheduled scrapes. Top velocity winner "${topTrend?.title}" demonstrates non-linear momentum acceleration, fitted cleanly with Prophet additive curves. High-contrast metal design elements are capturing pinboards. Adapted functional food ingredients (Adaptogenic adaptogens wellness) indicate persistent long-term consumer loyalty profiles. Minor negative sentiments noticed under Rust-native package compiler tools related to setup struggles, resolving cleanly in newer documents.`,
      tableCsv: `Week Period,Raw Ingest Capacity,Top Domain Category,Mean Velocity Index,Forecast Model\nWeek 24,1.42M items,AI & Tech,81.4,Prophet-Additive\nWeek 23,1.25M items,Design & Creative,78.2,XGBRegressor\nWeek 22,1.31M items,Lifestyle,73.1,Prophet-Multiplicative`,
      metadata: {
        runsTracked: 315,
        confidenceLevel: '95.6% MAPE mean',
        processedWords: '31,480,200 parsed segments'
      }
    },
    monthly: {
      id: 'REP-MONTH-M06',
      title: 'Monthly Advanced Insights Compendium — June 2026',
      subtitle: 'Executive trend forecasting synthesis mapping tech & design lifecycles.',
      summary: `Analysis of early market signals identifies solid validation vectors. Generative cinematic creative video tools are leading product design priorities. Metal post-minimalism is entering commercial furniture lines. Bio-derived fungi material pack casing (Mycelium eco-packaging) is scaling up as commercial logistics alternatives under ESG budgets. Open startups transparent stripe metrics builds (Hyper-Personalized Open Startups) are building customer brand alignment. Adaptive food ingredients are sustaining biohacking market caps. Recommend tactical product resources focusing on these 5 high-score vectors.`,
      tableCsv: `Cluster Name,Detected Month,Validation Rank,Momentum Score,Predictive Trajectory\nGenerative Pipelines,June 2026,Rank 1,94/100,Exponential Acceleration\nPost-Minimalist Space,June 2026,Rank 2,82/100,Linear Progression\nAdaptogen Wellness,June 2026,Rank 3,75/100,Stable Asymptotic\nBio Infrastructure,June 2026,Rank 4,70/100,S-Curve Plateau`,
      metadata: {
        runsTracked: 1320,
        confidenceLevel: '92.4% historical fit',
        processedWords: '142,509,400 parsed segments'
      }
    }
  };

  const activeReport = reportData[activeReportType];

  // Raw copy trigger
  const handleCopyReport = () => {
    navigator.clipboard.writeText(JSON.stringify(activeReport, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Raw file downloader
  const handleDownloadReport = () => {
    const textContent = `
=============================================
TRENDPULSE INTELLIGENCE SYSTEM REPORT
Report ID: ${activeReport.id}
Title: ${activeReport.title}
=============================================
Subtitle: ${activeReport.subtitle}
Confidence Level: ${activeReport.metadata.confidenceLevel}
Pipeline Runs Analyzed: ${activeReport.metadata.runsTracked}

SUMMARY PROFILE:
${activeReport.summary}

TABULAR DATA REPRESENTATION (CSV FORMAT):
${activeReport.tableCsv}

=============================================
Database Synced: 2026-06-18 UTC
Generated dynamically via spaCy/Prophet Pipelines.
=============================================
    `;
    const element = document.createElement('a');
    const file = new Blob([textContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${activeReport.id}_TrendPulse_Report.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6" id="reports-center-wrapper">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#285A48]/30 pb-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F5F7F6]" id="reports-heading">Reports & Executive Summaries</h2>
          <p className="text-xs text-[#A7C3B7] mt-1">Generates complete text syntheses, raw csv blocks, and modeling metadata exports on-demand.</p>
        </div>
        <div className="flex gap-2 mt-3 sm:mt-0" id="report-type-selectors">
          {(['daily', 'weekly', 'monthly'] as const).map(type => (
            <button
              key={type}
              onClick={() => setActiveReportType(type)}
              className={`px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider rounded-sm border cursor-pointer ${
                activeReportType === type
                  ? 'bg-[#285A48] text-[#B0E4CC] border-[#B0E4CC]'
                  : 'bg-[#122420]/40 text-[#A7C3B7] border-[#285A48]/50 hover:border-[#285A48]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Preview & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="reports-grid">
        {/* Left Column (Report details / stats) - 5 cols */}
        <div className="lg:col-span-5 bg-[#122420] border border-[#285A48]/50 p-5 rounded-sm flex flex-col justify-between" id="report-meta-panel">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-[#285A48]/40 border border-[#B0E4CC]/20 px-2.5 py-1 text-[10px] font-mono text-[#B0E4CC] rounded-full uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5" />
              Period: {activeReportType.toUpperCase()} STATUS
            </div>

            <div>
              <span className="text-[10px] font-mono text-[#408A71] block">REPORT ID</span>
              <strong className="text-sm font-mono text-[#F5F7F6]">{activeReport.id}</strong>
            </div>

            <div className="space-y-2 border-t border-[#285A48]/30 pt-4 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-[#A7C3B7]">Confidence Rating:</span>
                <strong className="text-[#B0E4CC]">{activeReport.metadata.confidenceLevel}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A7C3B7]">Evaluated Models runs:</span>
                <strong className="text-[#F5F7F6]">{activeReport.metadata.runsTracked} Runs</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A7C3B7]">Scanned Words segments:</span>
                <strong className="text-[#F5F7F6]">{activeReport.metadata.processedWords}</strong>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-[#285A48]/30 space-y-3" id="reports-actions">
            <button
              onClick={handleDownloadReport}
              className="w-full py-2.5 bg-[#B0E4CC] hover:bg-[#F5F7F6] text-[#091413] font-display font-medium text-xs text-center font-bold tracking-wider transition-all rounded-sm flex items-center justify-center gap-2"
              id="btn-download-report"
            >
              <Download className="w-4 h-4" />
              Download Report File (.TXT)
            </button>

            <button
              onClick={handleCopyReport}
              className="w-full py-2.5 bg-transparent hover:bg-[#285A48]/20 text-[#A7C3B7] hover:text-[#F5F7F6] border border-[#285A48] font-mono text-xs text-center font-semibold transition-all rounded-sm flex items-center justify-center gap-2"
              id="btn-copy-report"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  Copied Report JSON Parameters!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy raw JSON Report
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column (Live report rendering block) - 7 cols */}
        <div className="lg:col-span-7 bg-[#091413] border border-[#285A48]/55 p-6 rounded-sm font-mono text-xs space-y-6 overflow-hidden" id="report-live-preview">
          {/* Header */}
          <div className="border-b border-[#285A48] pb-4">
            <div className="text-[9px] text-[#408A71] block tracking-widest uppercase">TrendPulse Intelligence Document</div>
            <h3 className="text-sm font-bold text-[#F5F7F6] mt-1">{activeReport.title}</h3>
            <p className="text-[11px] text-[#A7C3B7] mt-1 italic">{activeReport.subtitle}</p>
          </div>

          {/* Body Section */}
          <div className="space-y-4">
            <div className="text-[10px] uppercase font-bold text-[#B0E4CC] tracking-wider">Executive Synthesis</div>
            <p className="text-[#A7C3B7] leading-relaxed text-[11.5px] font-sans">{activeReport.summary}</p>
          </div>

          {/* Generated CSV table section formatted for preview */}
          <div className="space-y-2 border-t border-[#285A48]/30 pt-4">
            <div className="text-[10px] uppercase font-bold text-[#B0E4CC] tracking-wider mb-2">Internal CSV Record Extraction</div>
            <pre className="bg-[#122420]/35 border border-[#285A48]/30 p-3 rounded-sm text-[10.5px] text-[#A7C3B7] leading-relaxed overflow-x-auto whitespace-pre">
              {activeReport.tableCsv}
            </pre>
          </div>

          {/* Footer of the document */}
          <div className="border-t border-[#285A48]/20 pt-4 text-[9.5px] text-[#408A71] flex justify-between">
            <span>DATABASE INTEGRATED CORE: POSTGRESQL OK</span>
            <span>SYSTEM CONSOLE: MODEL_STABLE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
