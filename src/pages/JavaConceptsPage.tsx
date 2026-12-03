import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Code2, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { JAVA_CONCEPTS } from '../data/javaConcepts';
import { ConceptCategory, JavaConcept } from '../types/learning';
import { highlightJavaLine } from '../utils/javaHighlighter';

interface JavaConceptsPageProps {
  selectedConceptId: string | null;
  onSelectConcept: (id: string | null) => void;
  onJumpToLine: (line: number) => void;
}

const CATEGORIES: ('All' | ConceptCategory)[] = [
  'All',
  'Java Basics',
  'OOP',
  'Control Flow',
  'Collections',
  'Files & Safety',
];

const DIAGRAM_TONE_CLASSES: Record<string, string> = {
  cream: 'bg-[#F8F3EB] border-[#C8B6A6]',
  blush: 'bg-[#E8D2D5]/45 border-[#C8B6A6]',
  lavender: 'bg-[#DCD7EA]/55 border-[#C8B6A6]',
  peach: 'bg-[#C8B6A6]/30 border-[#C8B6A6]',
  cherry: 'bg-[#923D50]/10 border-[#923D50]/45',
};

const EASE = [0.22, 1, 0.36, 1] as const;

export const JavaConceptsPage: React.FC<JavaConceptsPageProps> = ({
  selectedConceptId,
  onSelectConcept,
  onJumpToLine,
}) => {
  const [category, setCategory] = useState<'All' | ConceptCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConcepts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JAVA_CONCEPTS.filter((concept) => {
      const matchesCat = category === 'All' || concept.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        concept.title.toLowerCase().includes(q) ||
        concept.shortDescription.toLowerCase().includes(q) ||
        concept.whatItMeans.toLowerCase().includes(q)
      );
    });
  }, [category, searchQuery]);

  const activeConcept: JavaConcept | null = useMemo(() => {
    if (!selectedConceptId) return null;
    return JAVA_CONCEPTS.find((c) => c.id === selectedConceptId) || null;
  }, [selectedConceptId]);

  const activeIndex = activeConcept
    ? JAVA_CONCEPTS.findIndex((c) => c.id === activeConcept.id)
    : -1;
  const prevConcept = activeIndex > 0 ? JAVA_CONCEPTS[activeIndex - 1] : null;
  const nextConcept =
    activeIndex >= 0 && activeIndex < JAVA_CONCEPTS.length - 1
      ? JAVA_CONCEPTS[activeIndex + 1]
      : null;

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">
      <AnimatePresence mode="wait">
        {!activeConcept ? (
          /* CLEAN BROWSE VIEW */
          <motion.div
            key="concepts-list"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            <header className="border-b border-[#C8B6A6]/70 pb-7">
              <h1 className="font-editorial text-4xl font-bold tracking-tight text-[#29252A] sm:text-5xl">
                Java Concepts
              </h1>
              <p className="mt-2.5 mb-2 text-base leading-[1.75] text-[#29252A]/80 sm:text-lg">
                Understand the Java ideas used to build DriveWay Rentals.
              </p>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-xs">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#29252A]/45"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search concepts..."
                    aria-label="Search Java concepts"
                    className="w-full border border-[#C8B6A6] bg-[#FFFEFC] py-2 pr-3 pl-9 text-sm text-[#29252A] placeholder:text-[#29252A]/45 focus:border-[#923D50] focus:outline-none"
                  />
                </div>

                <div
                  role="tablist"
                  aria-label="Filter concepts by category"
                  className="flex flex-wrap gap-x-5 gap-y-2"
                >
                  {CATEGORIES.map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCategory(cat)}
                        className={`relative cursor-pointer whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                          active
                            ? 'text-[#923D50]'
                            : 'text-[#29252A]/65 hover:text-[#29252A]'
                        }`}
                      >
                        {cat}
                        {active && (
                          <motion.span
                            layoutId="concept-filter-underline"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            aria-hidden="true"
                            className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#923D50]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </header>

            {filteredConcepts.length === 0 ? (
              <div className="py-12 text-base text-[#29252A]/75">
                No concepts matched "{searchQuery}".{' '}
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCategory('All');
                  }}
                  className="cursor-pointer font-medium text-[#923D50] underline underline-offset-4"
                >
                  Show all concepts
                </button>
              </div>
            ) : (
              <div className="mt-4 divide-y divide-[#C8B6A6]/50">
                {filteredConcepts.map((concept) => (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => {
                      onSelectConcept(concept.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:bg-[#FFFEFC]/60 px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#923D50]"
                  >
                    <div>
                      <h2 className="font-editorial text-xl font-bold text-[#29252A] transition-colors group-hover:text-[#923D50] sm:text-2xl">
                        {concept.title}
                      </h2>
                      <p className="mt-1.5 mb-0.5 text-sm leading-[1.75] text-[#29252A]/75 sm:text-base">
                        {concept.shortDescription}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#923D50] opacity-70 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          /* SPACIOUS SINGLE-CONCEPT READING LAYOUT */
          <motion.article
            key={`concept-${activeConcept.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="mx-auto max-w-3xl"
          >
            {/* Quiet Top Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C8B6A6]/60 pb-5">
              <button
                type="button"
                onClick={() => {
                  onSelectConcept(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#29252A]/75 transition-colors hover:text-[#923D50]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all concepts
              </button>

              <button
                type="button"
                onClick={() => onJumpToLine(activeConcept.jumpLine)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#923D50] hover:underline underline-offset-4"
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View {activeConcept.lineLabel} in Code Explorer</span>
              </button>
            </div>

            {/* Concept Heading */}
            <header className="mt-8">
              <p className="text-sm font-medium text-[#923D50]">
                {activeConcept.category}
              </p>
              <h1 className="font-editorial mt-2 text-4xl font-bold tracking-tight text-[#29252A] sm:text-5xl">
                {activeConcept.title}
              </h1>
            </header>

            {/* Focused 5-Part Lesson */}
            <div className="mt-10 space-y-10">
              {/* 1. What does it mean? */}
              <section>
                <h2 className="font-editorial text-2xl font-bold text-[#29252A]">
                  What does it mean?
                </h2>
                <p className="mt-3 mb-3 text-base leading-[1.75] text-[#29252A]/85 sm:text-[17px]">
                  {activeConcept.whatItMeans}
                </p>
              </section>

              {/* 2. Why do we use it? */}
              <section>
                <h2 className="font-editorial text-2xl font-bold text-[#29252A]">
                  Why do we use it?
                </h2>
                <p className="mt-3 mb-3 text-base leading-[1.75] text-[#29252A]/85 sm:text-[17px]">
                  {activeConcept.whyWeUseIt}
                </p>
              </section>

              {/* 3. Where is it used in DriveWay Rentals? */}
              <section>
                <h2 className="font-editorial text-2xl font-bold text-[#29252A]">
                  Where is it used in DriveWay Rentals?
                </h2>
                <p className="mt-3 mb-3 text-base leading-[1.75] text-[#29252A]/85">
                  {activeConcept.whereInProject}{' '}
                  <span className="font-mono text-xs text-[#29252A]/55">
                    ({activeConcept.lineLabel})
                  </span>
                </p>

                <div className="mt-4 overflow-x-auto bg-[#1D1A20] p-5 text-[13.5px] leading-[1.65] text-[#F8F3EB] code-scroll sm:p-6 sm:text-sm">
                  <pre className="font-mono">
                    {activeConcept.codeSnippet.split('\n').map((line, idx) => (
                      <div key={idx} className="whitespace-pre">
                        {highlightJavaLine(line, 'none', '')}
                      </div>
                    ))}
                  </pre>
                </div>
              </section>

              {/* 4. Understand the code */}
              <section>
                <h2 className="font-editorial text-2xl font-bold text-[#29252A]">
                  Understand the code
                </h2>
                <ul className="mt-3.5 mb-2 space-y-3.5 text-base leading-[1.75] text-[#29252A]/85">
                  {activeConcept.understandTheCode.map((line, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-[#923D50]" aria-hidden="true">•</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Optional diagram only when it genuinely clarifies */}
              {activeConcept.diagram && (
                <section className="pt-2">
                  <p className="text-sm font-medium text-[#29252A]/70">
                    {activeConcept.diagram.title}
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {activeConcept.diagram.nodes.map((node, idx) => (
                      <div
                        key={idx}
                        className={`border p-3.5 ${
                          DIAGRAM_TONE_CLASSES[node.tone || 'cream']
                        }`}
                      >
                        <p className="font-mono text-xs font-semibold text-[#29252A]">
                          {node.label}
                        </p>
                        <p className="mt-1 text-xs leading-[1.75] text-[#29252A]/80">
                          {node.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 5. Remember this */}
              <section className="border border-[#C8B6A6]/70 bg-[#E8D2D5]/30 p-6">
                <h2 className="font-editorial text-xl font-bold text-[#923D50]">
                  Remember this
                </h2>
                <p className="mt-2 mb-1 text-base leading-[1.75] text-[#29252A] sm:text-[17px]">
                  {activeConcept.rememberThis}
                </p>
              </section>
            </div>

            {/* Quiet Sequential Next / Previous Footer */}
            <nav
              aria-label="Concept sequence"
              className="mt-12 flex items-center justify-between gap-4 border-t border-[#C8B6A6]/60 pt-6"
            >
              {prevConcept ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectConcept(prevConcept.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#29252A]/75 transition-colors hover:text-[#923D50]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{prevConcept.title}</span>
                </button>
              ) : (
                <span />
              )}

              {nextConcept ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectConcept(nextConcept.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#923D50] hover:underline underline-offset-4"
                >
                  <span>{nextConcept.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <span />
              )}
            </nav>
          </motion.article>
        )}
      </AnimatePresence>
    </main>
  );
};
