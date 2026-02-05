export interface TimelineEvent {
  timestamp: string;
  description: string;
  category: 'trigger' | 'detection' | 'impact' | 'recovery' | 'info';
}

export interface RootCause {
  hypothesis: string;
  confidence: number; // 0-100
  reasoning: string;
}

export interface MissedIntervention {
  timestamp: string;
  action: string;
  reasoning: string;
}

export interface DashboardInsight {
  anomaly: string;
  spike_timing: string;
  metric_guess: string;
  correlation: string;
}

export interface IncidentAnalysis {
  timeline: TimelineEvent[];
  rootCauses: RootCause[];
  missedIntervention: MissedIntervention;
  dashboard_insight?: DashboardInsight;
}

export const SAMPLE_INCIDENT = `{
  "incident_id": "INC-2026-1008",
  "service": "payment-gateway",
  "start_time_utc": "2026-02-05T16:00:00Z",
  "events": [
    {"time_utc":"2026-02-05T16:00:00Z","source":"deploy","detail":"Deployment started v2.4.1"},
    {"time_utc":"2026-02-05T16:05:00Z","source":"metric","detail":"Latency increasing on /charge endpoint"},
    {"time_utc":"2026-02-05T16:08:00Z","source":"log","detail":"ERROR: Connection timeout to DB primary"},
    {"time_utc":"2026-02-05T16:15:00Z","source":"metric","detail":"Payment success rate dropped below 95%"},
    {"time_utc":"2026-02-05T16:20:00Z","source":"action","detail":"Auto-scaling group added instances"},
    {"time_utc":"2026-02-05T16:30:00Z","source":"action","detail":"Rolled back to v2.4.0"},
    {"time_utc":"2026-02-05T16:35:00Z","source":"metric","detail":"Metrics recovering"}
  ]
}`;
