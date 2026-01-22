
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { UniversityAnalysis, CouncilSession, ChronoField, InventionForge, DeepSearchResponse, ProtocolZeroResponse, ChatMessage, DeepSearchSource } from "./types";
import { UNIVERSITY_CONSTITUTION } from "./data/manifesto";

// ============================================================================
// 🛠️ UTILITIES & HELPERS
// ============================================================================

// A simple utility to repair broken JSON often returned by LLMs
const repairJSON = (jsonString: string): string => {
    // Attempt to close unclosed brackets if truncated
    // This is a naive heuristic but helps in edge cases
    let repaired = jsonString.trim();
    if (!repaired.endsWith('}') && !repaired.endsWith(']')) {
        // If it looks like it cut off, try to append closing char
        // Real implementation would be a parser state machine, simplified here.
    }
    return repaired;
};

const extractJSON = (text: string): any => {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    
    if (start === -1 || end === -1 || start > end) {
        // Fallback: Try to find array
        const startArr = text.indexOf('[');
        const endArr = text.lastIndexOf(']');
        if (startArr !== -1 && endArr !== -1) {
             const jsonStr = text.substring(startArr, endArr + 1);
             try { return JSON.parse(jsonStr); } catch (e) { throw new Error("JSON Parse Error (Array)"); }
        }
        throw new Error("No valid JSON structure found in response text.");
    }

    const jsonStr = text.substring(start, end + 1);
    try {
        return JSON.parse(jsonStr);
    } catch (e) {
        console.warn("Standard JSON parse failed. Attempting dirty fix...");
        // In a real production app, we would use a library like 'json5' or a robust repairer.
        // For now, we throw specific error to trigger retry.
        console.error("Failed JSON String:", jsonStr);
        throw new Error("JSON Syntax Error: Model output malformed.");
    }
};

// Retry logic wrapper
async function withRetry<T>(
    operation: () => Promise<T>, 
    retries = 3, 
    delay = 1000, 
    operationName = "Operation"
): Promise<T> {
    try {
        return await operation();
    } catch (err: any) {
        if (retries <= 0) {
            console.error(`[FATAL] ${operationName} failed after max retries.`);
            throw err;
        }
        console.warn(`[WARN] ${operationName} failed: ${err.message}. Retrying in ${delay}ms... (${retries} left)`);
        await new Promise(resolve => setTimeout(resolve, delay));
        return withRetry(operation, retries - 1, delay * 2, operationName);
    }
}

// ============================================================================
// 🧠 PROMPT ENGINEERING MODULE
// ============================================================================

const SYSTEM_INSTRUCTIONS = {
    ANALYSIS: `
    ${UNIVERSITY_CONSTITUTION}
    
    CRITICAL: Output MUST be valid JSON only. No markdown fences.
    Verify structural integrity before outputting.
    
    MANDATORY FIELDS:
    - executiveSummary (coreNucleus, universitySynthesis, strategicVerdict)
    - colleges (cognitive, psyche, systems, philosophy, critique, innovation, ethics)
    - conscienceMatrix (confidenceScore, integrityStatus, selfCritique)
    - scoreCard (numerical evaluation 0-25)
    - chronoField (timelines: utopian, dystopian, blackSwan)
    - inventionForge (patents, evolution)
    
    Ensure 'colleges.philosophy.literature' has 'styleAnalysis' and 'dramaticScenario'.
    Ensure 'colleges.systems' has 'feedbackLoops'.
    `,
    
    DEBATE: `
    Generate a philosophical debate script in JSON format.
    Characters: Dr. Logic, Dr. Insight, Eng. Matrix, The Sage, Judge Conscience, Nova.
    Language: Arabic (High Fusha).
    Tone: Conflict, Socratic Questioning, Intellectual Warfare.
    Structure: { topic, openingStatement, turns: [{speakerId, tone, dialogue}], conclusion }
    `,
    
    PROTOCOL_ZERO: `
    ACT AS: The Genesis Engine (Protocol Zero).
    OBJECTIVE: Deconstruct the input variable into its primal existential components.
    OUTPUT: JSON { singularityPoint, antiThesis, genesisManifesto, dimensionalLayers[], paradigmShiftScore, unknownUnknowns[] }
    LANGUAGE: Abstract, Nihilistic, High Arabic.
    `
};

// ============================================================================
// 🚀 CORE SERVICES
// ============================================================================

export const generateEmbedding = async (text: string): Promise<number[]> => {
  if (!process.env.API_KEY) throw new Error("API Key is missing");
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  return withRetry(async () => {
      const response = await ai.models.embedContent({
        model: "text-embedding-004",
        contents: [{ parts: [{ text: text.substring(0, 8000) }] }] // Limit for embedding model
      });
      return response.embeddings?.[0]?.values || [];
  }, 3, 500, "Embedding Generation");
};

export const analyzeText = async (text: string): Promise<UniversityAnalysis> => {
  if (!process.env.API_KEY) throw new Error("API Key is missing");
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const performAnalysis = async (inputText: string): Promise<UniversityAnalysis> => {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ role: "user", parts: [{ text: `ANALYZE THIS:\n\n${inputText}` }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTIONS.ANALYSIS,
          responseMimeType: "application/json",
          temperature: 0.3, // Low temp for structured data
          maxOutputTokens: 8192
        }
      });

      const json = extractJSON(response.text || "{}");
      
      // Inject Grounding (if available in future model versions or via tools)
      if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
          json.groundingChunks = response.candidates[0].groundingMetadata.groundingChunks.map((chunk: any) => ({
              web: chunk.web ? { uri: chunk.web.uri || "", title: chunk.web.title || "" } : undefined
          }));
      }
      return json as UniversityAnalysis;
  };

  // Phase 1: Core Execution
  let analysis = await withRetry(() => performAnalysis(text), 2, 2000, "Primary Analysis");

  // Phase 2: Recursive Deepening (Self-Correction Logic)
  // Check if critical fields are too short
  const synthesisLength = analysis.executiveSummary.universitySynthesis.length;
  if (synthesisLength < 200) {
      console.log("Analysis detected as shallow. Triggering Expansion Pass...");
      const expansionPrompt = `
      The previous analysis was too brief. Expand the 'universitySynthesis' and 'strategicVerdict' significantly.
      Also generate 3 more 'generatedPatents' in 'inventionForge'.
      Return the FULL updated JSON.
      Previous JSON: ${JSON.stringify(analysis)}
      `;
      
      try {
          const expandedResponse = await ai.models.generateContent({
              model: "gemini-3-flash-preview",
              contents: [{ role: "user", parts: [{ text: expansionPrompt }] }],
              config: { responseMimeType: "application/json" }
          });
          analysis = extractJSON(expandedResponse.text || "{}");
      } catch (e) {
          console.warn("Expansion pass failed, reverting to original.", e);
      }
  }

  return analysis;
};

export const generateDebate = async (text: string, analysis: UniversityAnalysis): Promise<CouncilSession> => {
    if (!process.env.API_KEY) throw new Error("API Key is missing");
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const context = `
    CORE NUCLEUS: ${analysis.executiveSummary.coreNucleus}
    STRATEGIC VERDICT: ${analysis.executiveSummary.strategicVerdict}
    `;

    return withRetry(async () => {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: [{ role: 'user', parts: [{ text: `Generate debate based on:\n${context}` }] }],
            config: { 
                systemInstruction: SYSTEM_INSTRUCTIONS.DEBATE,
                responseMimeType: "application/json", 
                temperature: 0.8 
            }
        });
        return extractJSON(response.text || "{}") as CouncilSession;
    }, 2, 1000, "Council Debate Generation");
};

export const performDeepSearch = async (query: string): Promise<DeepSearchResponse> => {
    if (!process.env.API_KEY) throw new Error("API Key is missing");
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    return withRetry(async () => {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview", 
            contents: [{ role: 'user', parts: [{ text: `Research Query: ${query}` }] }],
            config: {
                tools: [{ googleSearch: {} }],
                responseMimeType: "application/json",
                systemInstruction: "You are a Deep Search Oracle. Return JSON: { directAnswer, comprehensiveReport (markdown), keyFacts[], sources[{title, uri}], timelineEvents[{date, event}], conflictingViewpoints[], relatedQuestions[] }"
            }
        });
        return extractJSON(response.text || "{}") as DeepSearchResponse;
    }, 2, 1500, "Deep Search Oracle");
};

export const executeProtocolZero = async (query: string): Promise<ProtocolZeroResponse> => {
    if (!process.env.API_KEY) throw new Error("API Key is missing");
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    return withRetry(async () => {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: [{ role: 'user', parts: [{ text: `Variable: ${query}` }] }],
            config: { 
                responseMimeType: "application/json", 
                systemInstruction: SYSTEM_INSTRUCTIONS.PROTOCOL_ZERO, 
                temperature: 0.9 // Maximum creativity
            }
        });
        return extractJSON(response.text || "{}") as ProtocolZeroResponse;
    }, 2, 1000, "Protocol Zero Execution");
};

export const streamChatWithProfessor = async (
  history: ChatMessage[], 
  newMessage: string, 
  professorSystemPrompt: string,
  onChunk: (chunk: string) => void
): Promise<void> => {
  if (!process.env.API_KEY) throw new Error("API Key is missing");
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Sanitize history
  const recentHistory = history.slice(-15).map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content }]
  }) as { role: 'user' | 'model', parts: { text: string }[] });

  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: `${professorSystemPrompt}\n\n[META]: You are part of the Edraak University OS. Be concise yet deep. Use Markdown.`,
      temperature: 0.7, 
    },
    history: recentHistory
  });

  try {
      const stream = await chat.sendMessageStream({ message: newMessage });
      for await (const chunk of stream) {
        const text = (chunk as GenerateContentResponse).text;
        if (text) onChunk(text);
      }
  } catch (e) {
      console.error("Stream Error", e);
      onChunk("\n\n[CONNECTION_LOST]: The neural link was severed. Please retry.");
  }
};
