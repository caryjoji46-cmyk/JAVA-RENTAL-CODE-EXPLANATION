import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  JAVA_ASSET_PATH,
  JAVA_FILENAME,
  JAVA_SOURCE_CODE,
  JAVA_SOURCE_LINES,
} from '../data/javaSource';
import {
  CLASS_EXPLANATIONS,
  METHOD_EXPLANATIONS,
  SOURCE_SECTIONS,
} from '../data/codeMap';
import {
  ConceptHighlightKey,
  highlightJavaLine,
  lineMatchesConcept,
} from '../utils/javaHighlighter';

interface CodeExplorerPageProps {
  initialTargetLine: number | null;
  onClearTargetLine: () => void;
  onOpenConcept: (conceptId: string) => void;
}

type NavigatorTab = 'sections' | 'classes' | 'methods';
type MobilePane = 'browse' | 'code' | 'explanation';

const EASE = [0.22, 1, 0.36, 1] as const;

export const CodeExplorerPage: React.FC<CodeExplorerPageProps> = ({
  initialTargetLine,
  onClearTargetLine,
  onOpenConcept,
}) => {
  const [navTab, setNavTab] = useState<NavigatorTab>('sections');
  const [mobilePane, setMobilePane] = useState<MobilePane>('code');

  const [selectedSectionId, setSelectedSectionId] = useState<string>(SOURCE_SECTIONS[0].id);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [selectedMethodId, setSelectedMethodId] = useState<string | null>(null);

  const [activeLine, setActiveLine] = useState<number>(1);
  const [jumpInput, setJumpInput] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchMatchIndex, setSearchMatchIndex] = useState<number>(0);
  const [conceptHighlight, setConceptHighlight] = useState<ConceptHighlightKey>('none');
  const [copied, setCopied] = useState<boolean>(false);

  const lineRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const scrollToLine = (lineNumber: number) => {
    const clamped = Math.max(1, Math.min(JAVA_SOURCE_LINES.length, lineNumber));
    setActiveLine(clamped);
    requestAnimationFrame(() => {
      const el = lineRefs.current[clamped];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  };

  const syncSelectionForLine = (lineNumber: number) => {
    const matchingMethod = METHOD_EXPLANATIONS.find(
      (m) => lineNumber >= m.startLine && lineNumber <= m.endLine
    );
    const matchingClass = CLASS_EXPLANATIONS.find((c) => {
      if (c.id === 'cls-main') return false;
      const parts = c.lineRange.match(/(\d+)/g);
      if (!parts) return false;
      const start = Number(parts[0]);
      const end = parts[1] ? Number(parts[1]) : start;
      return lineNumber >= start && lineNumber <= end;
    });
    const matchingSection = SOURCE_SECTIONS.find(
      (s) => lineNumber >= s.startLine && lineNumber <= s.endLine
    );

    if (matchingMethod) {
      setSelectedMethodId(matchingMethod.id);
      setSelectedClassId(null);
      if (matchingSection) setSelectedSectionId(matchingSection.id);
    } else if (matchingClass) {
      setSelectedClassId(matchingClass.id);
      setSelectedMethodId(null);
      if (matchingSection) setSelectedSectionId(matchingSection.id);
    } else if (matchingSection) {
      setSelectedSectionId(matchingSection.id);
      setSelectedClassId(null);
      setSelectedMethodId(null);
    }
  };

  useEffect(() => {
    if (initialTargetLine !== null) {
      syncSelectionForLine(initialTargetLine);
      scrollToLine(initialTargetLine);
      setMobilePane('code');
      onClearTargetLine();
    }
  }, [initialTargetLine, onClearTargetLine]);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const hits: number[] = [];
    JAVA_SOURCE_LINES.forEach((line, idx) => {
      if (line.toLowerCase().includes(q)) hits.push(idx + 1);
    });
    return hits;
  }, [searchQuery]);

  useEffect(() => {
    if (searchMatches.length > 0) {
      setSearchMatchIndex(0);
      scrollToLine(searchMatches[0]);
    }
  }, [searchQuery]);

  const handleStepMatch = (dir: 1 | -1) => {
    if (searchMatches.length === 0) return;
    const nextIdx = (searchMatchIndex + dir + searchMatches.length) % searchMatches.length;
    setSearchMatchIndex(nextIdx);
    scrollToLine(searchMatches[nextIdx]);
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!Number.isNaN(num)) {
      syncSelectionForLine(num);
      scrollToLine(num);
      setMobilePane('code');
    }
  };

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(JAVA_SOURCE_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const selectedMethod = useMemo(
    () => METHOD_EXPLANATIONS.find((m) => m.id === selectedMethodId) || null,
    [selectedMethodId]
  );

  const selectedClass = useMemo(
    () => CLASS_EXPLANATIONS.find((c) => c.id === selectedClassId) || null,
    [selectedClassId]
  );

  const selectedSection = useMemo(
    () => SOURCE_SECTIONS.find((s) => s.id === selectedSectionId) || SOURCE_SECTIONS[0],
    [selectedSectionId]
  );

  const activeRange = useMemo(() => {
    if (selectedMethod) return { start: selectedMethod.startLine, end: selectedMethod.endLine };
    if (selectedClass) {
      const nums = selectedClass.lineRange.match(/\d+/g);
      if (nums) {
        const start = Number(nums[0]);
        const end = nums[1] ? Number(nums[1]) : start;
        return { start, end };
      }
    }
    return { start: selectedSection.startLine, end: selectedSection.endLine };
  }, [selectedMethod, selectedClass, selectedSection]);

  const activeExplanationKey = selectedMethod
    ? `method-${selectedMethod.id}`
    : selectedClass
      ? `class-${selectedClass.id}`
      : `sec-${selectedSection.id}`;

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
      {/* Header & Workspace Controls */}
      <header className="border-b border-[#C8B6A6]/70 pb-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-editorial text-3xl font-bold tracking-tight text-[#29252A] sm:text-4xl">
              Code Explorer
            </h1>
            <p className="mt-1.5 mb-1 text-sm leading-[1.75] text-[#29252A]/75">
              Complete <code className="font-mono text-xs text-[#923D50]">{JAVA_FILENAME}</code> ({JAVA_SOURCE_LINES.length} lines). Select any section, class, method, or line to read its explanation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border border-[#C8B6A6] bg-[#FFFEFC] px-3.5 py-2 text-xs font-medium text-[#29252A] transition-colors hover:border-[#923D50] hover:text-[#923D50]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#923D50]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Source
                </>
              )}
            </button>

            <a
              href={JAVA_ASSET_PATH}
              download={JAVA_FILENAME}
              className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#923D50] px-3.5 py-2 text-xs font-medium text-[#FFFEFC] transition-colors hover:bg-[#7A3142]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download .java
            </a>
          </div>
        </div>

        {/* Search, Jump to Line, Concept Highlight */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#29252A]/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search source (e.g. bookingFlow, Comparator, ATOMIC_MOVE)..."
              aria-label="Search source code"
              className="w-full border border-[#C8B6A6] bg-[#FFFEFC] py-1.5 pr-24 pl-8 text-xs text-[#29252A] placeholder:text-[#29252A]/45 focus:border-[#923D50] focus:outline-none"
            />
            {searchMatches.length > 0 && (
              <div className="absolute top-1/2 right-1.5 flex -translate-y-1/2 items-center gap-1">
                <span className="font-mono text-[11px] text-[#923D50] tabular-nums">
                  {searchMatchIndex + 1}/{searchMatches.length}
                </span>
                <button
                  type="button"
                  onClick={() => handleStepMatch(-1)}
                  aria-label="Previous match"
                  className="cursor-pointer p-0.5 text-[#29252A]/70 hover:bg-[#F8F3EB]"
                >
                  <ChevronUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepMatch(1)}
                  aria-label="Next match"
                  className="cursor-pointer p-0.5 text-[#29252A]/70 hover:bg-[#F8F3EB]"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
            <input
              type="number"
              min={1}
              max={JAVA_SOURCE_LINES.length}
              value={jumpInput}
              onChange={(e) => setJumpInput(e.target.value)}
              placeholder="Line #"
              aria-label="Jump to line number"
              className="w-20 border border-[#C8B6A6] bg-[#FFFEFC] px-2.5 py-1.5 font-mono text-xs text-[#29252A] tabular-nums focus:border-[#923D50] focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer border border-[#C8B6A6] bg-[#FFFEFC] px-3 py-1.5 text-xs font-medium text-[#29252A] hover:border-[#923D50] hover:text-[#923D50]"
            >
              Jump
            </button>
          </form>

          <div className="flex items-center gap-2">
            <label htmlFor="concept-highlight-select" className="text-xs text-[#29252A]/70">
              Highlight:
            </label>
            <select
              id="concept-highlight-select"
              value={conceptHighlight}
              onChange={(e) => setConceptHighlight(e.target.value as ConceptHighlightKey)}
              className="border border-[#C8B6A6] bg-[#FFFEFC] px-2.5 py-1.5 font-mono text-xs text-[#29252A] focus:border-[#923D50] focus:outline-none"
            >
              <option value="none">None</option>
              <option value="abstract">abstract</option>
              <option value="extends">extends / super</option>
              <option value="implements">implements</option>
              <option value="Serializable">Serializable</option>
              <option value="ArrayList">ArrayList / List</option>
              <option value="Comparator">Comparator</option>
              <option value="try-catch">try / catch</option>
              <option value="static">static</option>
              <option value="final">final</option>
            </select>
          </div>
        </div>

        {/* Mobile View Switcher */}
        <div className="mt-4 grid grid-cols-3 border border-[#C8B6A6]/75 bg-[#FFFEFC] p-1 lg:hidden">
          {(
            [
              { id: 'browse', label: 'Browse' },
              { id: 'code', label: 'Code' },
              { id: 'explanation', label: 'Explanation' },
            ] as { id: MobilePane; label: string }[]
          ).map((pane) => (
            <button
              key={pane.id}
              type="button"
              onClick={() => setMobilePane(pane.id)}
              className={`cursor-pointer py-1.5 text-xs font-medium transition-colors ${
                mobilePane === pane.id
                  ? 'bg-[#923D50] text-[#FFFEFC]'
                  : 'text-[#29252A]/75'
              }`}
            >
              {pane.label}
            </button>
          ))}
        </div>
      </header>

      {/* 3-Pane Workspace */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Navigator */}
        <aside
          className={`lg:col-span-3 ${
            mobilePane === 'browse' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex h-[680px] flex-col border border-[#C8B6A6]/75 bg-[#FFFEFC]">
            <div className="grid grid-cols-3 border-b border-[#C8B6A6]/55 bg-[#F8F3EB]/60 p-1">
              {(
                [
                  { id: 'sections', label: 'Sections' },
                  { id: 'classes', label: 'Classes' },
                  { id: 'methods', label: 'Methods' },
                ] as { id: NavigatorTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setNavTab(tab.id)}
                  className={`cursor-pointer py-1.5 text-xs font-medium transition-colors ${
                    navTab === tab.id
                      ? 'bg-[#FFFEFC] text-[#923D50] border border-[#C8B6A6]/60'
                      : 'text-[#29252A]/65 hover:text-[#29252A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="paper-scroll flex-1 divide-y divide-[#C8B6A6]/35 overflow-y-auto">
              {navTab === 'sections' &&
                SOURCE_SECTIONS.map((sec) => {
                  const isActive =
                    !selectedClassId && !selectedMethodId && selectedSectionId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => {
                        setSelectedSectionId(sec.id);
                        setSelectedClassId(null);
                        setSelectedMethodId(null);
                        scrollToLine(sec.startLine);
                        setMobilePane('code');
                      }}
                      className={`w-full cursor-pointer px-3.5 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-[#E8D2D5]/40' : 'hover:bg-[#F8F3EB]/70'
                      }`}
                    >
                      <p
                        className={`text-xs font-medium ${
                          isActive ? 'text-[#923D50]' : 'text-[#29252A]'
                        }`}
                      >
                        {sec.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#29252A]/55 tabular-nums">
                        Lines {sec.startLine}–{sec.endLine}
                      </p>
                    </button>
                  );
                })}

              {navTab === 'classes' &&
                CLASS_EXPLANATIONS.map((cls) => {
                  const isActive = selectedClassId === cls.id;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => {
                        setSelectedClassId(cls.id);
                        setSelectedMethodId(null);
                        scrollToLine(cls.jumpLine);
                        setMobilePane('code');
                      }}
                      className={`w-full cursor-pointer px-3.5 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-[#E8D2D5]/40' : 'hover:bg-[#F8F3EB]/70'
                      }`}
                    >
                      <p
                        className={`font-mono text-xs font-medium ${
                          isActive ? 'text-[#923D50]' : 'text-[#29252A]'
                        }`}
                      >
                        {cls.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#29252A]/60">
                        {cls.kind} · {cls.lineRange}
                      </p>
                    </button>
                  );
                })}

              {navTab === 'methods' &&
                METHOD_EXPLANATIONS.map((method) => {
                  const isActive = selectedMethodId === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => {
                        setSelectedMethodId(method.id);
                        setSelectedClassId(null);
                        scrollToLine(method.startLine);
                        setMobilePane('code');
                      }}
                      className={`w-full cursor-pointer px-3.5 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-[#E8D2D5]/40' : 'hover:bg-[#F8F3EB]/70'
                      }`}
                    >
                      <p
                        className={`font-mono text-xs font-medium ${
                          isActive ? 'text-[#923D50]' : 'text-[#29252A]'
                        }`}
                      >
                        {method.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#29252A]/55 tabular-nums">
                        Lines {method.startLine}–{method.endLine}
                      </p>
                    </button>
                  );
                })}
            </div>
          </div>
        </aside>

        {/* Center Dark Code Editor */}
        <section
          aria-label="Java source code editor"
          className={`lg:col-span-5 ${
            mobilePane === 'code' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex h-[680px] flex-col overflow-hidden border border-[#29252A] bg-[#242027] text-[#F8F3EB]">
            {/* Editor Title Bar */}
            <div className="flex items-center justify-between border-b border-[#38323D] bg-[#1D1A20] px-4 py-2.5 font-mono text-xs">
              <span className="text-[#E8D2D5]">{JAVA_FILENAME}</span>
              <span className="text-[#9A92A0] tabular-nums">
                Line {activeLine} / {JAVA_SOURCE_LINES.length}
              </span>
            </div>

            {/* Verbatim Code Lines */}
            <div className="code-scroll flex-1 overflow-auto py-2.5 font-mono text-[13px] leading-[1.65]">
              {JAVA_SOURCE_LINES.map((line, index) => {
                const lineNum = index + 1;
                const isSelectedLine = activeLine === lineNum;
                const isInRange =
                  lineNum >= activeRange.start && lineNum <= activeRange.end;
                const isConceptLine = lineMatchesConcept(line, conceptHighlight);

                let rowClass = 'hover:bg-[#38323D]/45';
                if (isSelectedLine) {
                  rowClass = 'bg-[#923D50]/30';
                } else if (isConceptLine) {
                  rowClass = 'bg-[#E8D2D5]/12';
                } else if (isInRange) {
                  rowClass = 'bg-[#DCD7EA]/7';
                }

                return (
                  <div
                    key={lineNum}
                    ref={(el) => {
                      lineRefs.current[lineNum] = el;
                    }}
                    onClick={() => {
                      setActiveLine(lineNum);
                      syncSelectionForLine(lineNum);
                    }}
                    className={`flex cursor-pointer px-3 transition-colors duration-150 ${rowClass}`}
                  >
                    <span className="w-11 shrink-0 select-none pr-3 text-right text-[#9A92A0] tabular-nums">
                      {lineNum}
                    </span>
                    <span className="whitespace-pre text-[#F8F3EB]">
                      {highlightJavaLine(line, conceptHighlight, searchQuery)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right Warm Explanation Panel */}
        <aside
          aria-label="Code explanation panel"
          className={`lg:col-span-4 ${
            mobilePane === 'explanation' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="paper-scroll h-[680px] overflow-y-auto border border-[#C8B6A6]/75 bg-[#FFFEFC] p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExplanationKey}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE }}
              >
                {selectedMethod ? (
                  <div className="space-y-5">
                    <div className="border-b border-[#C8B6A6]/55 pb-4">
                      <p className="font-mono text-xs text-[#29252A]/60 tabular-nums">
                        {selectedMethod.kind} · Lines {selectedMethod.startLine}–{selectedMethod.endLine}
                      </p>
                      <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#29252A]">
                        {selectedMethod.name}
                      </h2>
                      <p className="mt-2 bg-[#F8F3EB] px-2.5 py-1.5 font-mono text-[11px] text-[#29252A]">
                        {selectedMethod.signature}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        What this method does
                      </h3>
                      <p className="mt-1.5 mb-2 text-sm leading-[1.75] text-[#29252A]/85">
                        {selectedMethod.whatItDoes}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        Why it is written this way
                      </h3>
                      <p className="mt-1.5 mb-2 text-sm leading-[1.75] text-[#29252A]/85">
                        {selectedMethod.whyWrittenThisWay}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-y border-[#C8B6A6]/45 py-3 text-xs">
                      <div>
                        <p className="font-semibold text-[#29252A]">Inputs</p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#29252A]/80">
                          {selectedMethod.inputs}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#29252A]">Returns</p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#29252A]/80">
                          {selectedMethod.outputs}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        Important steps inside
                      </h3>
                      <ol className="mt-1.5 mb-2 space-y-2 text-sm leading-[1.75] text-[#29252A]/85">
                        {selectedMethod.importantSteps.map((step, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="font-mono text-xs text-[#923D50] tabular-nums">
                              {i + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        Java concepts involved
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedMethod.conceptsInvolved.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => onOpenConcept(c.id)}
                            className="cursor-pointer border border-[#C8B6A6] bg-[#DCD7EA]/45 px-2.5 py-1 text-xs font-medium text-[#29252A] transition-colors hover:border-[#923D50] hover:text-[#923D50]"
                          >
                            {c.label} →
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        How it connects to the project
                      </h3>
                      <p className="mt-1.5 mb-2 text-sm leading-[1.75] text-[#29252A]/85">
                        {selectedMethod.connectsTo}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-[#29252A]/65">
                        Calls: {selectedMethod.callsMethods.join(', ')}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#29252A]/65">
                        Called by: {selectedMethod.calledBy.join(', ')}
                      </p>
                    </div>
                  </div>
                ) : selectedClass ? (
                  <div className="space-y-5">
                    <div className="border-b border-[#C8B6A6]/55 pb-4">
                      <p className="font-mono text-xs text-[#29252A]/60 tabular-nums">
                        {selectedClass.kind} · {selectedClass.lineRange}
                      </p>
                      <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#29252A]">
                        {selectedClass.name}
                      </h2>
                      <p className="mt-1 font-mono text-xs text-[#923D50]">
                        {selectedClass.extendsOrImplements}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        Purpose
                      </h3>
                      <p className="mt-1.5 mb-2 text-sm leading-[1.75] text-[#29252A]/85">
                        {selectedClass.purpose}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        Why it is written this way
                      </h3>
                      <p className="mt-1.5 mb-2 text-sm leading-[1.75] text-[#29252A]/85">
                        {selectedClass.whyWrittenThisWay}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        Data it stores
                      </h3>
                      <dl className="mt-1.5 divide-y divide-[#C8B6A6]/40 border-y border-[#C8B6A6]/55">
                        {selectedClass.dataStored.map((field) => (
                          <div key={field.name} className="py-2 text-xs">
                            <dt className="font-mono font-semibold text-[#29252A]">
                              {field.name}{' '}
                              <span className="font-normal text-[#923D50]">({field.type})</span>
                            </dt>
                            <dd className="mt-0.5 text-[#29252A]/75">{field.role}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        Methods / Constants
                      </h3>
                      <p className="mt-1 font-mono text-xs leading-relaxed text-[#29252A]/85">
                        {selectedClass.methodsOrConstants.join(' · ')}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        Java concepts involved
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedClass.conceptsInvolved.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => onOpenConcept(c.id)}
                            className="cursor-pointer border border-[#C8B6A6] bg-[#DCD7EA]/45 px-2.5 py-1 text-xs font-medium text-[#29252A] transition-colors hover:border-[#923D50] hover:text-[#923D50]"
                          >
                            {c.label} →
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        How it connects to the project
                      </h3>
                      <p className="mt-1.5 mb-2 text-sm leading-[1.75] text-[#29252A]/85">
                        {selectedClass.connectsTo}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="border-b border-[#C8B6A6]/55 pb-4">
                      <p className="font-mono text-xs text-[#29252A]/60 tabular-nums">
                        Section · Lines {selectedSection.startLine}–{selectedSection.endLine}
                      </p>
                      <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#29252A]">
                        {selectedSection.title}
                      </h2>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        What this code does
                      </h3>
                      <p className="mt-1.5 mb-2 text-sm leading-[1.75] text-[#29252A]/85">
                        {selectedSection.whatItDoes}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        Why it is written this way
                      </h3>
                      <p className="mt-1.5 mb-2 text-sm leading-[1.75] text-[#29252A]/85">
                        {selectedSection.whyWrittenThisWay}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        Java concepts involved
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedSection.conceptsInvolved.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => onOpenConcept(c.id)}
                            className="cursor-pointer border border-[#C8B6A6] bg-[#DCD7EA]/45 px-2.5 py-1 text-xs font-medium text-[#29252A] transition-colors hover:border-[#923D50] hover:text-[#923D50]"
                          >
                            {c.label} →
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#923D50]">
                        How it connects to the rest of the project
                      </h3>
                      <p className="mt-1.5 mb-2 text-sm leading-[1.75] text-[#29252A]/85">
                        {selectedSection.connectsTo}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </main>
  );
};
