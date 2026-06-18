import React, { useState } from 'react';
import { TREND_DATABASE } from './data';
import { TrendItem } from './types';
import LandingView from './components/LandingView';
import DashboardView from './components/DashboardView';
import ExplorerView from './components/ExplorerView';
import PlatformInsightsView from './components/PlatformInsightsView';
import ForecastCenterView from './components/ForecastCenterView';
import ReportsCenterView from './components/ReportsCenterView';
import ArchitectureCenterView from './components/ArchitectureCenterView';
import SettingsView from './components/SettingsView';

import { 
  Building2, 
  LayoutDashboard, 
  Search, 
  LineChart, 
  FileText, 
  Sliders, 
  Terminal, 
  Radio, 
  LogOut, 
  Activity, 
  Clock,
  User,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [inApp, setInApp] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [trends, setTrends] = useState<TrendItem[]>(TREND_DATABASE);
  const [selectedTrend, setSelectedTrend] = useState<TrendItem | null>(null);

  // Access trend details instantly across views
  const handleSelectTrend = (trend: TrendItem | null) => {
    setSelectedTrend(trend);
    setActiveTab('explorer');
  };

  const handleNavigateTabWithReset = (tab: string) => {
    setActiveTab(tab);
    if (tab !== 'explorer') {
      setSelectedTrend(null);
    }
  };

  return (
    <div className="bg-[#091413] text-[#F5F7F6] min-h-screen selection:bg-[#B0E4CC] selection:text-[#091413] font-sans" id="app-root">
      <AnimatePresence mode="wait">
        {!inApp ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <LandingView onEnterApp={() => setInApp(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="workspace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="flex min-h-screen"
            id="workspace-layout"
          >
            {/* Sidebar Columns (Enterprise Slate Theme) */}
            <aside className="w-64 bg-[#122420] border-r border-[#285A48]/40 flex flex-col justify-between hidden md:flex" id="control-sidebar">
              <div>
                {/* Logo section */}
                <div className="p-6 border-b border-[#285A48]/30 flex items-center gap-2.5" id="sidebar-logo-header">
                  <div className="bg-[#285A48] text-[#B0E4CC] font-display font-black px-2.5 py-1 text-base border border-[#B0E4CC]/20 rounded-sm">
                    T
                  </div>
                  <span className="font-display font-semibold text-lg tracking-tight text-[#F5F7F6]">
                    Trend<span className="text-[#B0E4CC]">Pulse</span>
                  </span>
                </div>

                {/* Navigation Rows */}
                <nav className="p-4 space-y-1" id="sidebar-core-nav">
                  <div className="text-[10px] font-mono text-[#408A71] tracking-wider uppercase mb-2 px-3">CORE SUITE</div>
                  
                  {[
                    { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
                    { id: 'explorer', label: 'Trend Explorer', icon: Search },
                    { id: 'insights', label: 'Platform Insights', icon: Radio },
                    { id: 'forecasts', label: 'Forecast Center', icon: LineChart },
                    { id: 'reports', label: 'Reports Center', icon: FileText }
                  ].map((navItem) => {
                    const IconComponent = navItem.icon;
                    const isActive = activeTab === navItem.id;
                    return (
                      <button
                        key={navItem.id}
                        onClick={() => handleNavigateTabWithReset(navItem.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-sm font-display text-xs font-semibold tracking-wide transition-colors cursor-pointer text-left outline-none ${
                          isActive 
                            ? 'bg-[#285A48] text-[#B0E4CC] border-l-2 border-[#B0E4CC]' 
                            : 'text-[#A7C3B7] hover:bg-[#285A48]/20 hover:text-[#F5F7F6]'
                        }`}
                        id={`nav-link-${navItem.id}`}
                      >
                        <IconComponent className={`w-4 h-4 ${isActive ? 'text-[#B0E4CC]' : 'text-[#408A71]'}`} />
                        {navItem.label}
                      </button>
                    );
                  })}

                  <div className="text-[10px] font-mono text-[#408A71] tracking-wider uppercase pt-4 mb-2 px-3">ENGINE OPERATIONS</div>
                  
                  {[
                    { id: 'settings', label: 'System Settings', icon: Sliders },
                    { id: 'architecture', label: 'MLOps Architect Hub', icon: Terminal }
                  ].map((navItem) => {
                    const IconComponent = navItem.icon;
                    const isActive = activeTab === navItem.id;
                    return (
                      <button
                        key={navItem.id}
                        onClick={() => handleNavigateTabWithReset(navItem.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-sm font-display text-xs font-semibold tracking-wide transition-colors cursor-pointer text-left outline-none ${
                          isActive 
                            ? 'bg-[#285A48] text-[#B0E4CC] border-l-2 border-[#B0E4CC]' 
                            : 'text-[#A7C3B7] hover:bg-[#285A48]/20 hover:text-[#F5F7F6]'
                        }`}
                        id={`nav-link-${navItem.id}`}
                      >
                        <IconComponent className={`w-4 h-4 ${isActive ? 'text-[#B0E4CC]' : 'text-[#408A71]'}`} />
                        {navItem.label}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Sidebar Footer User info block */}
              <div className="p-4 border-t border-[#285A48]/30 space-y-3 font-mono text-xs" id="sidebar-user-footer">
                <div className="bg-[#091413]/40 p-3 rounded-sm border border-[#285A48]/30 space-y-1">
                  <span className="text-[9px] text-[#408A71] uppercase leading-none block font-black">Authorized Analyst</span>
                  <div className="text-[#F5F7F6] truncate flex items-center gap-1.5 py-0.5">
                    <User className="w-3.5 h-3.5 text-[#B0E4CC]" />
                    <span>ujwalamandali3010@gmail.com</span>
                  </div>
                  <span className="text-[9px] text-[#408A71] block">Tier: Enterprise Master</span>
                </div>

                <button 
                  onClick={() => {
                    setInApp(false);
                    setActiveTab('dashboard');
                    setSelectedTrend(null);
                  }}
                  className="w-full py-2 bg-transparent hover:bg-red-950/20 text-[#A7C3B7] hover:text-red-400 border border-[#285A48] rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="btn-logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Leave App Terminal
                </button>
              </div>
            </aside>

            {/* Mobile Header top navigation if screen size small */}
            <div className="flex-1 flex flex-col min-h-screen" id="main-content-canvas">
              {/* Header Telemetry band */}
              <header className="h-16 border-b border-[#285A48]/30 px-6 flex items-center justify-between bg-[#122420]" id="telemetry-header">
                {/* Left: Mobile Title */}
                <div className="flex items-center gap-3 md:hidden">
                  <span className="font-display font-bold text-base text-[#F5F7F6]">Trend<span className="text-[#B0E4CC]">Pulse</span></span>
                </div>
                <div className="hidden md:flex items-center gap-4 text-xs font-mono text-[#A7C3B7]" id="desktop-telemetry-metrics">
                  <div className="flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <span>STAGED NODE: <strong className="text-[#F5F7F6]">node-4b2c1.asia-se1</strong></span>
                  </div>
                  <span className="text-[#285A48]">|</span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#B0E4CC]" />
                    <span>SYSTEM CLOCK: <strong className="text-[#F5F7F6]">2026-06-18 00:26 UTC</strong></span>
                  </div>
                </div>

                {/* Right: Mobile quick nav or status */}
                <div className="flex items-center gap-3" id="mobile-top-action-bar">
                  <div className="md:hidden flex gap-1 bg-[#091413]/50 p-1 rounded-sm border border-[#285A48]/30">
                    {['dashboard', 'explorer', 'forecasts', 'architecture'].map(t => (
                      <button
                        key={t}
                        onClick={() => setActiveTab(t)}
                        className={`px-2 py-1 text-[10px] font-mono rounded-sm transition-colors ${
                          activeTab === t ? 'bg-[#285A48] text-[#B0E4CC]' : 'text-[#A7C3B7]'
                        }`}
                      >
                        {t.slice(0, 4).toUpperCase()}
                      </button>
                    ))}
                    <button
                      onClick={() => setInApp(false)}
                      className="px-2 py-1 text-[10px] font-mono text-red-400"
                    >
                      OUT
                    </button>
                  </div>

                  <span className="text-xs bg-[#285A48] text-[#B0E4CC] border border-[#B0E4CC]/20 px-2.5 py-1 rounded-sm font-mono flex items-center gap-1.5 shadow-sm">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full inline-block animate-ping"></span>
                    SECURE NODE
                  </span>
                </div>
              </header>

              {/* App page canvases with scroll layouts */}
              <main className="flex-1 p-6 overflow-y-auto max-w-7xl w-full mx-auto" id="app-workspace-core">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.18 }}
                  >
                    {activeTab === 'dashboard' && (
                      <DashboardView 
                        trends={trends}
                        onSelectTrend={handleSelectTrend}
                        onNavigateTab={handleNavigateTabWithReset}
                      />
                    )}

                    {activeTab === 'explorer' && (
                      <ExplorerView 
                        trends={trends}
                        selectedTrend={selectedTrend}
                        onSelectTrend={setSelectedTrend}
                      />
                    )}

                    {activeTab === 'insights' && (
                      <PlatformInsightsView 
                        trends={trends}
                        onSelectTrend={handleSelectTrend}
                      />
                    )}

                    {activeTab === 'forecasts' && (
                      <ForecastCenterView 
                        trends={trends}
                      />
                    )}

                    {activeTab === 'reports' && (
                      <ReportsCenterView 
                        trends={trends}
                      />
                    )}

                    {activeTab === 'settings' && (
                      <SettingsView />
                    )}

                    {activeTab === 'architecture' && (
                      <ArchitectureCenterView />
                    )}
                  </motion.div>
                </AnimatePresence>
              </main>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
