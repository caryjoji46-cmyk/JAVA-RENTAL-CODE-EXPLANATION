export type NavPage = 'home' | 'overview' | 'concepts' | 'explorer';

export type ConceptCategory =
  | 'Java Basics'
  | 'OOP'
  | 'Control Flow'
  | 'Collections'
  | 'Files & Safety';

export interface ConceptDiagram {
  title: string;
  nodes: {
    label: string;
    detail: string;
    tone?: 'cream' | 'blush' | 'lavender' | 'peach' | 'cherry';
  }[];
}

export interface JavaConcept {
  id: string;
  title: string;
  category: ConceptCategory;
  shortDescription: string;
  lineLabel: string;
  jumpLine: number;
  whatItMeans: string;
  whyWeUseIt: string;
  whereInProject: string;
  codeSnippet: string;
  understandTheCode: string[];
  rememberThis: string;
  diagram?: ConceptDiagram;
}

export interface SourceSection {
  id: string;
  title: string;
  startLine: number;
  endLine: number;
  whatItDoes: string;
  whyWrittenThisWay: string;
  conceptsInvolved: { id: string; label: string }[];
  connectsTo: string;
}

export interface ClassExplanation {
  id: string;
  name: string;
  kind: 'Public Class' | 'Abstract Class' | 'Nested Class' | 'Enum';
  lineRange: string;
  jumpLine: number;
  extendsOrImplements: string;
  purpose: string;
  whyWrittenThisWay: string;
  dataStored: { name: string; type: string; role: string }[];
  methodsOrConstants: string[];
  connectsTo: string;
  conceptsInvolved: { id: string; label: string }[];
}

export interface MethodExplanation {
  id: string;
  name: string;
  signature: string;
  kind: 'Constructor' | 'Static Method' | 'Overridden Method' | 'Overloaded Method' | 'Abstract Method';
  startLine: number;
  endLine: number;
  whatItDoes: string;
  whyWrittenThisWay: string;
  inputs: string;
  outputs: string;
  importantSteps: string[];
  callsMethods: string[];
  calledBy: string[];
  connectsTo: string;
  conceptsInvolved: { id: string; label: string }[];
}
