import React from 'react';
import { 
  Eye, QrCode, MousePointerClick, Download, 
  TrendingUp, Activity, Terminal, ShieldCheck 
} from 'lucide-react';
import { MockAnalytics } from '../types';

interface AnalyticsPanelProps {
  analytics: MockAnalytics;
}

export default function AnalyticsPanel({ analytics }: AnalyticsPanelProps) {
  const { views, scans, clicks, downloads, clicksByPlatform, recentEvents } = analytics;

  // Calculate high-contrast progress/ratio for simple bar charts
  const maxClicks = Math.max(...Object.values(clicksByPlatform), 1);

  return (
    <div id="analytics-panel-root" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-md flex flex-col justify-between h-full">
      <div className="space-y-5">
        
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-500" />
              Smart Tap Telemetry
            </h3>
            <p className="text-xs text-slate-400 mt-1">Real-time engagement telemetry. (Interactions on your card preview dynamically trigger event counters below!)</p>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>LIVE</span>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { id: 'views', label: 'Profile Views', val: views, icon: <Eye className="w-4 h-4 text-blue-500" />, trend: '+14%' },
            { id: 'scans', label: 'QR Scans', val: scans, icon: <QrCode className="w-4 h-4 text-purple-500" />, trend: '+8%' },
            { id: 'clicks', label: 'Link Clicks', val: clicks, icon: <MousePointerClick className="w-4 h-4 text-amber-500" />, trend: '+19%' },
            { id: 'downloads', label: 'Downloads', val: downloads, icon: <Download className="w-4 h-4 text-emerald-500" />, trend: 'Steady' },
          ].map(kpi => (
            <div 
              id={`kpi-card-${kpi.id}`}
              key={kpi.id} 
              className="p-3 border border-slate-100 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-800/30 rounded-2xl flex flex-col justify-between"
            >
              <div className="flex justify-between items-center">
                <span className="p-1.5 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-50 dark:border-slate-700">
                  {kpi.icon}
                </span>
                <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 px-1 py-0.5 rounded">
                  {kpi.trend}
                </span>
              </div>
              <div className="mt-2.5">
                <span className="text-xl font-extrabold text-slate-900 dark:text-white block tracking-tight">
                  {kpi.val}
                </span>
                <span className="text-[10px] text-slate-400 font-medium block">
                  {kpi.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Engagement Channel Breakdown */}
        <div className="space-y-2.5">
          <h4 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Social Channels Traffic Breakdown</h4>
          
          <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 space-y-3">
            {Object.entries(clicksByPlatform).map(([platform, count]) => {
              const percentage = (count / maxClicks) * 100;
              return (
                <div id={`traffic-row-${platform}`} key={platform} className="space-y-1">
                  <div className="flex justify-between items-center text-[11px] font-medium text-slate-700 dark:text-slate-300 capitalize">
                    <span>{platform}</span>
                    <span className="font-mono text-xs">{count} click{count !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      id={`traffic-progress-${platform}`}
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Real-time Interaction logs stream */}
        <div className="space-y-2">
          <h4 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Terminal className="w-3.5 h-3.5 text-slate-400" />
            Live Interaction Logs
          </h4>

          <div className="h-28 bg-slate-950 rounded-2xl p-3 font-mono text-[9px] text-slate-300 overflow-y-auto space-y-1.5 border border-slate-900 shadow-inner">
            {recentEvents.length === 0 ? (
              <p className="text-slate-500 italic text-center py-6">Telemetry online. Awaiting card interactions...</p>
            ) : (
              recentEvents.map((evt, idx) => (
                <div id={`log-item-${idx}`} key={idx} className="flex justify-between items-start gap-2 border-b border-white/[0.04] pb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-blue-400">[{evt.timestamp}]</span>
                    <span className="text-slate-400 uppercase text-[8px] px-1 py-0.2 rounded bg-slate-900 border border-slate-800">
                      {evt.type}
                    </span>
                    <span className="text-slate-100">{evt.detail}</span>
                  </div>
                  <span className="text-emerald-500">ok</span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Security note */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-[10px] text-slate-400">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
        <span>TLS 1.3 Certified. Contact records never bypass client sandbox security.</span>
      </div>
    </div>
  );
}
