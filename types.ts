
// ==========================================
// 🏛️ COUNCIL & HISTORY
// ==========================================

export interface CouncilMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface CouncilTurn {
  speakerId: string;
  tone: string;
  dialogue: string;
}

export interface CouncilSession {
  turns: CouncilTurn[];
  openingStatement: string;
  conclusion: string;
  topic: string;
}

// ==========================================
// 💬 PROFESSOR CHAT PROTOCOL
// ==========================================

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface ProfessorProfile {
  id: string;
  name: string;
  title: string;
  faculty: string; // The specific department
  collegeId: string; // The grouping ID (e.g., 'mind', 'soul')
  icon: any; // Lucide Icon
  color: string;
  systemPrompt: string;
  greeting: string;
}

// 🔥 NEURAL ARCHIVE EXTENSION 🔥
export interface SynapticConnection {
  recordId: string;
  nucleus: string;
  similarity: number; // 0.0 to 1.0
  timestamp: number;
}

export interface HistoryRecord {
  id: string;
  timestamp: number;
  inputText: string;
  coreNucleus: string;
  analysis: UniversityAnalysis;
  embedding?: number[]; // The Vector Tensor (768 dimensions)
}

// ==========================================
// 🎓 UNIVERSITY ANALYSIS ARCHITECTURE
// ==========================================

export interface Book8Layers {
  surface: string;
  implicit: string;
  deepStructure: string;
  psychological: string;
  systemic: string;
}

export interface Book10Anatomy {
  nucleus: string;
  roots: string;
  trunk: string;
  branches: string;
  fruits: string;
}

export interface DepartmentAnalysis {
  name: string;
  comprehensiveReport: string;
  keyInsights: string[];
  layeredAnalysis: Book8Layers;
  anatomy: Book10Anatomy;
}

export interface LiteratureAnalysis {
  styleAnalysis: string;
  dramaticScenario: string;
}

// --- Colleges ---

export interface CognitiveCollege {
  metacognition: DepartmentAnalysis;
  naturalLogic: DepartmentAnalysis;
  biasDetection: DepartmentAnalysis;
  cognitiveMap: string[];
}

export interface PsycheCollege {
  psychologicalArchetype: string;
  deepMotivation: DepartmentAnalysis;
  resistancePatterns: DepartmentAnalysis;
  affectiveStates: DepartmentAnalysis;
}

export interface SystemsCollege {
  systemsAnalysis: DepartmentAnalysis;
  networkThinking: DepartmentAnalysis;
  changeDynamics: DepartmentAnalysis;
  feedbackLoops: string[];
}

export interface PhilosophyCollege {
  philosophicalStance: string;
  appliedEpistemology: DepartmentAnalysis;
  ontology: DepartmentAnalysis;
  theoryBuilding: DepartmentAnalysis;
  literature: LiteratureAnalysis;
}

export interface CritiqueCollege {
  validityScore: number;
  methodologicalCritique: DepartmentAnalysis;
  empiricalVerification: DepartmentAnalysis;
  epistemicRisk: DepartmentAnalysis;
}

export interface InnovationCollege {
  practicalApplications: DepartmentAnalysis;
  conceptualInnovation: DepartmentAnalysis;
  pedagogicalDesign: DepartmentAnalysis;
  toolsGenerated: string[];
}

export interface EthicsCollege {
  ethicalVerdict: string;
  appliedEthics: DepartmentAnalysis;
  dangerousPatterns: DepartmentAnalysis;
  epistemicImmunization: DepartmentAnalysis;
}

export interface Colleges {
  cognitive: CognitiveCollege;
  psyche: PsycheCollege;
  systems: SystemsCollege;
  philosophy: PhilosophyCollege;
  critique: CritiqueCollege;
  innovation: InnovationCollege;
  ethics: EthicsCollege;
}

export interface ExecutiveSummary {
  coreNucleus: string;
  universitySynthesis: string;
  strategicVerdict: string;
  recommendedPath: string;
  keyFindings: string[];
}

export interface ConscienceMatrix {
  confidenceScore: number;
  integrityStatus: 'STABLE' | 'UNCERTAIN' | 'CRITICAL';
  selfCritique: string;
  detectedGaps: string[];
}

export interface ScoreCard {
  comprehensiveness: number;
  depth: number;
  pluralism: number;
  precision: number;
  applicability: number;
  integrity: number;
  totalScore: number;
  auditNote: string;
}

// --- Time Machine & Innovation Forge ---

export interface TimelineScenario {
  year: number;
  scenarioName: string;
  description: string;
  probability: number;
  triggerEvent: string;
  chainOfEvents?: string[];
  keyActors?: string[];
  systemicImpacts?: string;
}

export interface ChronoField {
  utopianTimeline: TimelineScenario;
  dystopianTimeline: TimelineScenario;
  blackSwanTimeline: TimelineScenario;
  convergenceAnalysis?: string;
}

export interface PatentDraft {
  title: string;
  problemSolved: string;
  technicalMechanism: string;
  feasibility: string;
  marketAnalysis?: string;
  competitiveAdvantage?: string;
  implementationRoadmap?: string[];
}

export interface InventionForge {
  generatedPatents: PatentDraft[];
  selfEvolutionSuggestion: string;
  paradigmShifts?: string[];
  futureResearchDirections?: string[];
}

export interface GroundingChunk {
    web?: {
        uri: string;
        title: string;
    };
}

export interface UniversityAnalysis {
  executiveSummary: ExecutiveSummary;
  colleges: Colleges;
  conscienceMatrix: ConscienceMatrix;
  scoreCard: ScoreCard;
  chronoField: ChronoField;
  inventionForge: InventionForge;
  groundingChunks?: GroundingChunk[];
}

// --- Deep Search & Protocol Zero ---

export interface DeepSearchSource {
    title: string;
    uri: string;
}

export interface TimelineEvent {
    date: string;
    event: string;
}

export interface DeepSearchResponse {
    directAnswer: string;
    comprehensiveReport: string;
    keyFacts: string[];
    sources: DeepSearchSource[];
    timelineEvents: TimelineEvent[];
    conflictingViewpoints: string[];
    relatedQuestions: string[];
}

export interface DimensionalLayer {
    dimension: string;
    entropyLevel: number;
    stability: number;
    crystallizedTruth: string;
    thoughtTrace: string;
}

export interface ProtocolZeroResponse {
    singularityPoint: string;
    antiThesis: string;
    genesisManifesto: string;
    dimensionalLayers: DimensionalLayer[];
    paradigmShiftScore: number;
    unknownUnknowns: string[];
}
