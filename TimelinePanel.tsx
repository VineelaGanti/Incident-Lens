import React from 'react';
import { TimelineEvent } from '../types';
import { Clock, AlertTriangle, CheckCircle, Activity, Info } from 'lucide-react';

interface TimelinePanelProps {
  events: TimelineEvent[];
}

const getIcon = (category: string) => {
  switch (category) {
    case 'trigger': return <Activity className="w-5 h-5 text-orange-500" />;
    case 'impact': return <AlertTriangle className="w-5 h-5 text-red-500" />;
    case 'recovery': return <CheckCircle className="w-5 h-5 text-green-500" />;
    case 'detection': return <Clock className="w-5 h-5 text-blue-500" />;
    default: return <Info className="w-5 h-5 text-slate-400" />;
  }
};

const getBadgeColor = (category: string) => {
    switch (category) {
      case 'trigger': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'impact': return 'bg-red-100 text-red-800 border-red-200';
      case 'recovery': return 'bg-green-100 text-green-800 border-green-200';
      case 'detection': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

export const TimelinePanel: React.FC<TimelinePanelProps> = ({ events }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-full">
      <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Activity className="w-5 h-5 text-indigo-600" />
        Incident Timeline
      </h2>
      <div className="relative border-l-2 border-slate-100 ml-3 space-y-8">
        {events.map((event, idx) => (
          <div key={idx} className="relative pl-8">
            <span className={`absolute -left-[9px] top-1 w-5 h-5 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center`}>
                <div className="w-2 h-2 rounded-full bg-slate-300"></div>
            </span>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono text-sm font-medium text-slate-500">{event.timestamp}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium uppercase tracking-wide ${getBadgeColor(event.category)}`}>
                        {event.category}
                    </span>
                </div>
                <p className="text-slate-800 font-medium">{event.description}</p>
              </div>
              <div className="hidden sm:block">
                  {getIcon(event.category)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};