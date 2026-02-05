import React from 'react';
import { DashboardInsight } from '../types';
import { Eye, Activity, Clock, Link as LinkIcon, BarChart2 } from 'lucide-react';

interface DashboardInsightPanelProps {
  insight: DashboardInsight;
  imageUrl?: string | null;
}

export const DashboardInsightPanel: React.FC<DashboardInsightPanelProps> = ({ insight, imageUrl }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-full flex flex-col">
      <div className="flex items-start justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Eye className="w-5 h-5 text-indigo-600" />
            Visual Evidence Analysis
        </h2>
        {imageUrl && (
            <div className="w-16 h-12 bg-slate-100 rounded-md border border-slate-200 overflow-hidden shadow-sm flex-shrink-0">
                <img src={imageUrl} alt="Evidence" className="w-full h-full object-cover" />
            </div>
        )}
      </div>
      
      <div className="space-y-4 flex-1">
        {/* Anomaly */}
        <div className="bg-indigo-50/50 rounded-lg p-3 border border-indigo-100">
            <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-bold text-indigo-800 uppercase tracking-wide">Visible Anomaly</span>
            </div>
            <p className="text-sm text-slate-800 font-medium">{insight.anomaly}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Metric */}
            <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                <div className="flex items-center gap-2 mb-1">
                    <BarChart2 className="w-4 h-4 text-slate-500" />
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">Metric Spiked</span>
                </div>
                <p className="text-sm text-slate-800">{insight.metric_guess}</p>
            </div>

            {/* Timing */}
            <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">Est. Timing</span>
                </div>
                <p className="text-sm text-slate-800">{insight.spike_timing}</p>
            </div>
        </div>

        {/* Correlation */}
        <div className="border-t border-slate-100 pt-4 mt-auto">
            <div className="flex items-start gap-2">
                <LinkIcon className="w-4 h-4 text-slate-400 mt-0.5" />
                <div>
                     <span className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Incident Correlation</span>
                     <p className="text-sm text-slate-600 leading-relaxed">{insight.correlation}</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};