import React from 'react';
import { RootCause } from '../types';
import { BrainCircuit } from 'lucide-react';

interface RootCausePanelProps {
  causes: RootCause[];
}

export const RootCausePanel: React.FC<RootCausePanelProps> = ({ causes }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-full">
      <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <BrainCircuit className="w-5 h-5 text-indigo-600" />
        Root Cause Hypotheses
      </h2>
      <div className="space-y-6">
        {causes.map((cause, idx) => (
          <div key={idx} className="group">
            <div className="flex justify-between items-end mb-2">
              <h3 className="font-semibold text-slate-800 text-sm">{cause.hypothesis}</h3>
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                {cause.confidence}% Confidence
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 mb-3 overflow-hidden">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${cause.confidence}%` }}
              ></div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
              {cause.reasoning}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};