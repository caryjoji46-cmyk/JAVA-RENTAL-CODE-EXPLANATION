import React from 'react';

const JAVA_KEYWORDS = new Set([
  'abstract',
  'boolean',
  'break',
  'case',
  'catch',
  'char',
  'class',
  'continue',
  'default',
  'do',
  'double',
  'else',
  'enum',
  'extends',
  'false',
  'final',
  'for',
  'if',
  'implements',
  'import',
  'instanceof',
  'int',
  'long',
  'new',
  'null',
  'private',
  'public',
  'return',
  'static',
  'super',
  'switch',
  'this',
  'throw',
  'true',
  'try',
  'void',
  'while',
]);

const PROJECT_TYPES = new Set([
  'VehicleRentalSystem',
  'SystemData',
  'Vehicle',
  'Car',
  'Bike',
  'Customer',
  'Rental',
  'Payment',
  'Feedback',
  'VehicleCategory',
  'VehicleStatus',
  'RentalStatus',
  'PaymentMethod',
  'Serializable',
  'ArrayList',
  'List',
  'Map',
  'HashMap',
  'Comparator',
  'Collections',
  'Runnable',
  'Scanner',
  'String',
  'StringBuilder',
  'ObjectInputStream',
  'ObjectOutputStream',
  'FileInputStream',
  'FileOutputStream',
  'Path',
  'Paths',
  'Files',
  'StandardCopyOption',
  'SimpleDateFormat',
  'Calendar',
  'Date',
  'Locale',
  'Exception',
  'IOException',
  'FileNotFoundException',
  'AtomicMoveNotSupportedException',
  'NumberFormatException',
  'NoSuchElementException',
  'Object',
]);

export type ConceptHighlightKey =
  | 'none'
  | 'extends'
  | 'abstract'
  | 'implements'
  | 'Serializable'
  | 'ArrayList'
  | 'Comparator'
  | 'try-catch'
  | 'static'
  | 'final';

const CONCEPT_TOKENS: Record<ConceptHighlightKey, string[]> = {
  none: [],
  extends: ['extends', 'super'],
  abstract: ['abstract'],
  implements: ['implements'],
  Serializable: ['Serializable', 'serialVersionUID', 'ObjectOutputStream', 'ObjectInputStream'],
  ArrayList: ['ArrayList', 'List'],
  Comparator: ['Comparator', 'Collections', 'compare'],
  'try-catch': ['try', 'catch', 'Exception', 'IOException', 'FileNotFoundException'],
  static: ['static'],
  final: ['final'],
};

export function lineMatchesConcept(line: string, concept: ConceptHighlightKey): boolean {
  if (concept === 'none') return false;
  const tokens = CONCEPT_TOKENS[concept];
  return tokens.some((tok) => new RegExp(`\\b${tok}\\b`).test(line));
}

export function highlightJavaLine(
  line: string,
  conceptHighlight: ConceptHighlightKey,
  searchQuery: string
): React.ReactNode {
  if (!line) return ' ';

  const trimmed = line.trim();
  if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
    return <span className="italic text-[#9A92A0]">{line}</span>;
  }

  const activeTokens = new Set(CONCEPT_TOKENS[conceptHighlight] || []);
  const tokenRegex = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*$|\b[A-Za-z_][A-Za-z0-9_]*\b|\d+(?:\.\d+)?)/g;

  const parts: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      parts.push(line.slice(lastIdx, match.index));
    }
    const token = match[0];
    const isConceptToken = activeTokens.has(token);
    const isSearchHit =
      searchQuery.trim().length > 1 &&
      token.toLowerCase().includes(searchQuery.trim().toLowerCase());

    if (token.startsWith('//')) {
      parts.push(
        <span key={match.index} className="italic text-[#9A92A0]">
          {token}
        </span>
      );
    } else if (token.startsWith('"') || token.startsWith("'")) {
      parts.push(
        <span key={match.index} className="text-[#C8B6A6]">
          {token}
        </span>
      );
    } else if (isConceptToken) {
      parts.push(
        <mark
          key={match.index}
          className="rounded-sm bg-[#923D50] px-1 font-semibold text-[#FFFEFC]"
        >
          {token}
        </mark>
      );
    } else if (isSearchHit) {
      parts.push(
        <mark key={match.index} className="rounded-sm bg-[#E8D2D5] px-0.5 font-semibold text-[#29252A]">
          {token}
        </mark>
      );
    } else if (JAVA_KEYWORDS.has(token)) {
      parts.push(
        <span key={match.index} className="font-medium text-[#E8D2D5]">
          {token}
        </span>
      );
    } else if (PROJECT_TYPES.has(token)) {
      parts.push(
        <span key={match.index} className="font-medium text-[#DCD7EA]">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      parts.push(
        <span key={match.index} className="text-[#F8F3EB]/90">
          {token}
        </span>
      );
    } else {
      parts.push(token);
    }

    lastIdx = tokenRegex.lastIndex;
  }

  if (lastIdx < line.length) {
    parts.push(line.slice(lastIdx));
  }

  return parts;
}
