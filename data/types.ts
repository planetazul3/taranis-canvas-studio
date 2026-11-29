export type EpistemicClassification =
  | "dato_documentado"
  | "calculo_derivado"
  | "hipotesis"
  | "propuesta"
  | "por_confirmar"
  | "discrepancia";

export interface TaggedStatement {
  id: string;
  text: string;
  classification: EpistemicClassification;
  sourceRef?: string;
  note?: string;
}

export interface KpiRow {
  id: string;
  indicator: string;
  currentBaseline: string;
  target: string;
  timeframe: string;
  formula: string;
  source: string;
  owner: string;
  classification: EpistemicClassification;
  pendingValidation?: string;
}

export interface CanvasSectionBlock {
  blockNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  blockKey:
    | "problema"
    | "indicadores"
    | "sin_ia"
    | "con_ia"
    | "para_quien"
    | "datos"
    | "herramientas";
  titleEs: string;
  titleOriginalPt: string;
  summary: string;
  items: TaggedStatement[];
  subgroups?: {
    heading: string;
    classification: EpistemicClassification;
    points: string[];
  }[];
  kpis?: KpiRow[];
  complementaryKpis?: string;
}

export interface RiskControlItem {
  id: string;
  risk: string;
  control: string;
  classification: EpistemicClassification;
}

export interface ImplementationPhase {
  phase: string;
  title: string;
  description: string;
}

export interface ApprovalRow {
  role: string;
  assignee: string;
  status: string;
}

export interface CanvasDocument {
  code: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03";
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  organization: string;
  program: string;
  version: string;
  date: string;
  documentStatus: string;
  priorityOrder: number;
  qualitativeScores: {
    impact: number;
    effort: number;
    decision: string;
    scoreNote: string;
  };
  headlineMetric: {
    label: string;
    current: string;
    target: string;
    context: string;
    classification: EpistemicClassification;
  };
  executiveSummary: string;
  aiType: string;
  blocks: CanvasSectionBlock[];
  risksAndControls: RiskControlItem[];
  nonNegotiableLimits: string[];
  implementationPhases: ImplementationPhase[];
  pendingDecisions: string[];
  traceabilityNotes: string[];
  sourceFiles: string[];
  approvalControl: ApprovalRow[];
}

export interface GovernanceRiskRow {
  id: string;
  scope: string;
  risk: string;
  cause: string;
  potentialImpact: string;
  likelihood: number;
  impact: number;
  inherentLevel: number;
  preventiveControl: string;
  detectiveControl: string;
  proposedOwner: string;
  residualRisk: string;
  requiredEvidence: string;
  status: string;
}

export interface AiInventoryRow {
  id: string;
  canvasCode: "R0-CAN-01" | "R0-CAN-02" | "R0-CAN-03";
  systemName: string;
  purpose: string;
  businessOwner: string;
  providerModel: string;
  inputData: string;
  dataCategory: string;
  affectedUsers: string;
  proposedRiskLevel: string;
  supportedDecision: string;
  humanReview: string;
  integrationsPermissions: string;
  approvalStatus: string;
  reviewDate: string;
}

export interface JurisdictionRule {
  id: string;
  jurisdiction: string;
  framework: string;
  applicabilityScope: string;
  statusNote: string;
  keyObligations: string[];
  officialUrl?: string;
}

export interface SourceTraceabilityRow {
  id: string;
  fileName: string;
  location: string;
  backedData: string;
  relatedCanvases: string[];
  classification: EpistemicClassification;
  notes?: string;
}

export interface DiscrepancyRecord {
  id: string;
  title: string;
  sourceA: string;
  valueA: string;
  sourceB: string;
  valueB: string;
  difference: string;
  handlingRule: string;
  status: string;
}
