import React from 'react';
import { MissedIntervention } from '../types';
import { AlertOctagon, ArrowRight } from 'lucide-react';

interface InterventionPanelProps {
  intervention: MissedIntervention;
}

export const InterventionPanel: React.FC<InterventionPanelProps> = ({ intervention }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-full flex flex-col">
      <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        <AlertOctagon className="w-5 h-5 text-red-600" />
        Missed Intervention
      </h2>
      
      <div className="bg-red-50 border border-red-100 rounded-xl p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-3 mb-4">
            <div className="bg-white p-2 rounded-lg shadow-sm border border-red-100">
                <span className="block text-xs text-slate-400 font-semibold uppercase">Earliest Action</span>
                <span className="font-mono text-lg font-bold text-red-700">{intervention.timestamp}</span>
            </div>
            <ArrowRight className="text-red-300" />
            <div className="flex-1">
                <span className="block text-xs text-slate-400 font-semibold uppercase">Action</span>
                <span className="font-bold text-slate-800">{intervention.action}</span>
            </div>
        </div>
        
        <div className="mt-auto">
             <h4 className="text-xs font-bold text-red-800 uppercase tracking-wide mb-2">Why this matters</h4>
             <p className="text-sm text-slate-700 leading-relaxed">
                {intervention.reasoning}
             </p>
        </div>
      </div>
    </div>
  );
};