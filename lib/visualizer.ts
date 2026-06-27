export interface VisualizationStep {
  id: string;
  lineNumber: number;
  description: string;
  variables: Record<string, VariableState>;
  arrays?: ArrayState[];
  hashmaps?: HashMapState[];
  stacks?: StackState[];
  queues?: QueueState[];
  trees?: TreeState;
  graphs?: GraphState;
  highlight?: number[];
  result?: string;
}

export interface VariableState {
  name: string;
  value: unknown;
  type: string;
  changed: boolean;
  highlighted?: boolean;
}

export interface ArrayState {
  name: string;
  elements: ArrayElement[];
  activeIndex?: number;
  highlightedIndices?: number[];
  pointers?: { name: string; index: number; color: string }[];
}

export interface ArrayElement {
  value: unknown;
  index: number;
  highlighted: boolean;
  active: boolean;
  color?: string;
}

export interface HashMapState {
  name: string;
  entries: { key: string; value: unknown; highlighted: boolean }[];
  recentKey?: string;
}

export interface StackState {
  name: string;
  items: { value: unknown; highlighted: boolean }[];
  operation?: "push" | "pop" | "peek";
}

export interface QueueState {
  name: string;
  items: { value: unknown; highlighted: boolean }[];
  operation?: "enqueue" | "dequeue";
}

export interface TreeNode {
  id: string;
  value: unknown;
  left?: TreeNode;
  right?: TreeNode;
  highlighted?: boolean;
  active?: boolean;
  color?: string;
}

export interface TreeState {
  root: TreeNode | null;
  type: "binary" | "bst" | "avl" | "general";
  traversalPath?: string[];
}

export interface GraphNode {
  id: string;
  label: string;
  x?: number;
  y?: number;
  highlighted?: boolean;
  active?: boolean;
  visited?: boolean;
}

export interface GraphEdge {
  source: string;
  target: string;
  weight?: number;
  highlighted?: boolean;
  directed?: boolean;
}

export interface GraphState {
  nodes: GraphNode[];
  edges: GraphEdge[];
  type: "directed" | "undirected";
}

export interface AnimationData {
  steps: VisualizationStep[];
  language: string;
  code: string;
  title: string;
  summary: string;
}

// Parse AI response into animation steps
export function parseAnimationSteps(raw: string): VisualizationStep[] {
  try {
    const cleaned = raw
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();
    
    // Try to find JSON array in the response
    const jsonMatch = cleaned.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed as VisualizationStep[];
    }
    
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) return parsed as VisualizationStep[];
    if (parsed.steps) return parsed.steps as VisualizationStep[];
    
    return [];
  } catch {
    return [];
  }
}

// Parse problem explanation from AI
export interface ProblemExplanation {
  category: string[];
  title: string;
  explanation: string;
  bruteForce: string;
  optimal: string;
  timeComplexity: string;
  spaceComplexity: string;
  dryRun: string;
  visualization: VisualizationData;
}

export interface VisualizationData {
  type: "array" | "hashmap" | "tree" | "graph" | "dp" | "string" | "general";
  steps: VisStep[];
  initialState?: unknown;
}

export interface VisStep {
  description: string;
  highlight?: number[];
  state?: Record<string, unknown>;
  annotation?: string;
}

export function parseProblemExplanation(raw: string): Partial<ProblemExplanation> {
  try {
    const cleaned = raw
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();
    
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as Partial<ProblemExplanation>;
    }
    
    return JSON.parse(cleaned) as Partial<ProblemExplanation>;
  } catch {
    return {};
  }
}
