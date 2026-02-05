import { GoogleGenAI, Type } from "@google/genai";
import { IncidentAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeIncident = async (incidentJson: string, imageBase64?: string | null): Promise<IncidentAnalysis> => {
  const model = "gemini-3-flash-preview";

  let promptText = `Analyze the following production incident JSON data. 
    Act as a Senior Site Reliability Engineer (SRE).
    
    1. Construct a chronological timeline of key events. Categorize them as 'trigger', 'detection', 'impact', 'recovery', or 'info'.
    2. Identify the top 3 most likely root causes based on the logs/data provided. Assign a confidence score (0-100) and explain why.
    3. Identify the single most critical "Missed Intervention" point—the earliest moment where an action (like a rollback or flag disable) could have prevented further impact.

Output rules:
- Keep each timeline description under 120 characters.
- Treat explicit errors/exceptions as impact or detection, not info.
- If recommending automated rollback, mention a threshold (e.g., error rate > 5%).
- If a dashboard screenshot is provided, you MUST populate dashboard_insight. If uncertain, use "unknown" but fill all fields.

Data:
${incidentJson}`;


  if (imageBase64) {
    promptText += `
    
    A dashboard screenshot is provided. Analyze it to:
    1. Describe the visible anomaly.
    2. Estimate the spike timing.
    3. Explain what metric likely spiked.
    4. Correlate this visual evidence with the incident events.
    `;
  }

  const parts: any[] = [{ text: promptText }];

  if (imageBase64) {
    const matches = imageBase64.match(/^data:(.+);base64,(.+)$/);
    if (matches) {
      parts.push({
        inlineData: {
          mimeType: matches[1],
          data: matches[2]
        }
      });
    }
  }

  // Base schema properties
  const properties: any = {
    timeline: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          timestamp: { type: Type.STRING, description: "Time of the event, normalized" },
          description: { type: Type.STRING, description: "Clear, concise description of what happened" },
          category: { 
            type: Type.STRING, 
            enum: ['trigger', 'detection', 'impact', 'recovery', 'info'] 
          }
        },
        required: ["timestamp", "description", "category"]
      }
    },
    rootCauses: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          hypothesis: { type: Type.STRING },
          confidence: { type: Type.INTEGER },
          reasoning: { type: Type.STRING }
        },
        required: ["hypothesis", "confidence", "reasoning"]
      }
    },
    missedIntervention: {
      type: Type.OBJECT,
      properties: {
        timestamp: { type: Type.STRING },
        action: { type: Type.STRING },
        reasoning: { type: Type.STRING }
      },
      required: ["timestamp", "action", "reasoning"]
    }
  };

  const requiredFields = ["timeline", "rootCauses", "missedIntervention"];

  // Add dashboard_insight to schema if image is present
  if (imageBase64) {
    properties.dashboard_insight = {
      type: Type.OBJECT,
      properties: {
        anomaly: { type: Type.STRING },
        spike_timing: { type: Type.STRING },
        metric_guess: { type: Type.STRING },
        correlation: { type: Type.STRING }
      },
      required: ["anomaly", "spike_timing", "metric_guess", "correlation"]
    };
    requiredFields.push("dashboard_insight");
  }

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts }],
    config: {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: properties,
        required: requiredFields
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response from Gemini");
  }

  return JSON.parse(text) as IncidentAnalysis;
};