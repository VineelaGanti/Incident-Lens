import React, { useState } from 'react';
import { Search, Loader2, PlayCircle, AlertCircle, Image as ImageIcon, X } from 'lucide-react';
import { analyzeIncident } from './services/geminiService';
import { IncidentAnalysis, SAMPLE_INCIDENT } from './types';
import { TimelinePanel } from './components/TimelinePanel';
import { RootCausePanel } from './components/RootCausePanel';
import { InterventionPanel } from './components/InterventionPanel';
import { DashboardInsightPanel } from './components/DashboardInsightPanel';

const App: React.FC = () => {
  const [jsonInput, setJsonInput] = useState<string>('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<IncidentAnalysis | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
  };

  const handleAnalyze = async () => {
    if (!jsonInput.trim()) {
      setError("Please enter some incident JSON data first.");
      return;
    }

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeIncident(jsonInput, selectedImage);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || "Failed to analyze incident. Please check your input format or API key.");
    } finally {
      setLoading(false);
    }
  };

  const loadSample = () => {
    setJsonInput(SAMPLE_INCIDENT);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
                <Search className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Incident Lens</h1>
          </div>
          <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
             Powered by Gemini 3 Flash
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Input Section */}
        <section className="mb-10">
            <div className="flex justify-between items-end mb-3">
                <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Incident Data Source</h2>
                <button 
                    onClick={loadSample}
                    className="text-sm text-indigo-600 hover:text-indigo-800 hover:underline font-medium"
                >
                    Load Sample JSON
                </button>
            </div>
          
          <div className="bg-white border border-slate-300 rounded-xl shadow-sm overflow-hidden">
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="Paste your production incident JSON here..."
              className="w-full h-48 border-0 p-4 font-mono text-sm text-slate-800 focus:ring-0 resize-y outline-none"
            />
            
            <div className="bg-slate-50 border-t border-slate-200 p-3 flex flex-col sm:flex-row items-center justify-between gap-4">
               {/* Image Upload */}
               <div className="flex items-center gap-3 w-full sm:w-auto">
                  {!selectedImage ? (
                    <label className="cursor-pointer group flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors select-none">
                        <div className="p-2 bg-white border border-slate-200 rounded-lg group-hover:border-indigo-300 shadow-sm transition-colors">
                            <ImageIcon className="w-4 h-4" />
                        </div>
                        <span>Upload Dashboard Screenshot (Optional)</span>
                        <input type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleImageUpload} />
                    </label>
                  ) : (
                    <div className="flex items-center gap-3 bg-white pl-2 pr-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                        <div className="relative w-8 h-8 rounded overflow-hidden bg-slate-100">
                             <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-xs font-medium text-slate-600 truncate max-w-[150px]">Screenshot attached</span>
                        <button onClick={clearImage} className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-slate-50">
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </div>
                  )}
               </div>

                <button
                    onClick={handleAnalyze}
                    disabled={loading || !jsonInput}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-medium py-2 px-6 rounded-lg shadow-md transition-all active:scale-95 whitespace-nowrap"
                >
                    {loading ? (
                    <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                    </>
                    ) : (
                    <>
                        <PlayCircle className="w-4 h-4" />
                        Analyze Incident
                    </>
                    )}
                </button>
            </div>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-medium">{error}</p>
            </div>
          )}
        </section>

        {/* Results Section */}
        {analysis && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in-up">
            
            {/* Left Column: Timeline (Span 7) */}
            <div className="lg:col-span-7">
              <TimelinePanel events={analysis.timeline} />
            </div>

            {/* Right Column: Insights (Span 5) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Dashboard Insight (Conditional) */}
              {analysis.dashboard_insight && (
                <div className="flex-1">
                    <DashboardInsightPanel 
                        insight={analysis.dashboard_insight} 
                        imageUrl={selectedImage}
                    />
                </div>
              )}

              <div className="flex-1">
                  <InterventionPanel intervention={analysis.missedIntervention} />
              </div>
              <div className="flex-1">
                  <RootCausePanel causes={analysis.rootCauses} />
              </div>
            </div>
          </div>
        )}

        {!analysis && !loading && !error && (
            <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-500">Ready to analyze</h3>
                <p className="text-slate-400 text-sm mt-1">Paste your incident logs above to get started.</p>
            </div>
        )}
      </main>
    </div>
  );
};

export default App;