export interface GuideExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface AnalogyMapping {
  concept: string;
  realWorld: string;
}

export interface CodeSolution {
  title: string;
  language: string;
  timeComplexity: string;
  spaceComplexity: string;
  intuition: string;
  code: string;
}

export interface ArrayPointer {
  index: number;
  label: string;
}

export interface ArrayVisual {
  label?: string;
  cells: (string | number)[];
  highlights?: number[];
  window?: [number, number]; // inclusive [left, right]
  pointers?: ArrayPointer[];
}

export interface GridVisual {
  label?: string;
  rows: (string | number)[][];
  highlights?: [number, number][];
  active?: [number, number];
  legend?: { symbol: string; meaning: string }[];
}

export interface GraphVisual {
  label?: string;
  nodes: { id: string; label: string; x: number; y: number; highlight?: boolean }[];
  edges: { from: string; to: string; label?: string; directed?: boolean }[];
}

export interface DiagramStep {
  title: string;
  explanation: string;
  array?: ArrayVisual;
  grid?: GridVisual;
  graph?: GraphVisual;
  state: { label: string; value: string }[];
  callout?: string;
}

export interface ProblemGuide {
  leetcodeId: number;
  description: string;
  examples: GuideExample[];
  constraints: string[];
  analogy: {
    title: string;
    story: string;
    mapping: AnalogyMapping[];
  };
  simpleSolution: CodeSolution;
  optimalSolution: CodeSolution;
  diagramSteps: DiagramStep[];
}
