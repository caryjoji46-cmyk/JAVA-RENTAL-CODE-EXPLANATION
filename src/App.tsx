import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { NavPage } from './types/learning';
import { JAVA_CONCEPTS } from './data/javaConcepts';
import { JAVA_SOURCE_LINES } from './data/javaSource';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { ProjectOverviewPage } from './pages/ProjectOverviewPage';
import { JavaConceptsPage } from './pages/JavaConceptsPage';
import { CodeExplorerPage } from './pages/CodeExplorerPage';

const PAGE_EASE = [0.22, 1, 0.36, 1] as const;

interface ParsedRoute {
  page: NavPage;
  conceptId: string | null;
  line: number | null;
}

const VALID_CONCEPT_IDS = new Set(JAVA_CONCEPTS.map((c) => c.id));

function parseHash(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'home') {
    return { page: 'home', conceptId: null, line: null };
  }
  if (cleaned === 'overview') {
    return { page: 'overview', conceptId: null, line: null };
  }
  if (cleaned === 'concepts') {
    return { page: 'concepts', conceptId: null, line: null };
  }
  if (cleaned.startsWith('concepts/')) {
    const id = cleaned.slice('concepts/'.length);
    return {
      page: 'concepts',
      conceptId: VALID_CONCEPT_IDS.has(id) ? id : null,
      line: null,
    };
  }
  if (cleaned === 'explorer') {
    return { page: 'explorer', conceptId: null, line: null };
  }
  if (cleaned.startsWith('explorer/line-')) {
    const parsedLine = parseInt(cleaned.slice('explorer/line-'.length), 10);
    const validLine =
      !Number.isNaN(parsedLine) &&
      parsedLine >= 1 &&
      parsedLine <= JAVA_SOURCE_LINES.length
        ? parsedLine
        : null;
    return { page: 'explorer', conceptId: null, line: validLine };
  }
  return { page: 'home', conceptId: null, line: null };
}

function buildHash(page: NavPage, conceptId: string | null, line: number | null): string {
  if (page === 'home') return '#home';
  if (page === 'overview') return '#overview';
  if (page === 'concepts') {
    return conceptId ? `#concepts/${conceptId}` : '#concepts';
  }
  return line ? `#explorer/line-${line}` : '#explorer';
}

export default function App() {
  const initialRoute = parseHash(typeof window !== 'undefined' ? window.location.hash : '');
  const [activePage, setActivePage] = useState<NavPage>(initialRoute.page);
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(
    initialRoute.conceptId
  );
  const [targetCodeLine, setTargetCodeLine] = useState<number | null>(initialRoute.line);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHash(window.location.hash);
      setActivePage(next.page);
      setSelectedConceptId(next.conceptId);
      setTargetCodeLine(next.line);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const pushHash = (hash: string) => {
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
  };

  const navigateTo = useCallback((page: NavPage) => {
    const nextConcept = page === 'concepts' ? null : null;
    setSelectedConceptId(nextConcept);
    setTargetCodeLine(null);
    setActivePage(page);
    pushHash(buildHash(page, nextConcept, null));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openConcept = useCallback((conceptId: string | null) => {
    setSelectedConceptId(conceptId);
    setTargetCodeLine(null);
    setActivePage('concepts');
    pushHash(buildHash('concepts', conceptId, null));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const jumpToCodeLine = useCallback((line: number) => {
    setTargetCodeLine(line);
    setActivePage('explorer');
    pushHash(buildHash('explorer', null, line));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearTargetCodeLine = useCallback(() => {
    setTargetCodeLine(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F8F3EB] text-[#29252A]">
        <Navbar activePage={activePage} onNavigate={navigateTo} />

        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: PAGE_EASE }}
            >
              {activePage === 'home' && <HomePage onNavigate={navigateTo} />}

              {activePage === 'overview' && (
                <ProjectOverviewPage
                  onNavigate={navigateTo}
                  onJumpToLine={jumpToCodeLine}
                />
              )}

              {activePage === 'concepts' && (
                <JavaConceptsPage
                  selectedConceptId={selectedConceptId}
                  onSelectConcept={openConcept}
                  onJumpToLine={jumpToCodeLine}
                />
              )}

              {activePage === 'explorer' && (
                <CodeExplorerPage
                  initialTargetLine={targetCodeLine}
                  onClearTargetLine={clearTargetCodeLine}
                  onOpenConcept={(id) => openConcept(id)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="border-t border-[#C8B6A6]/50 py-6 text-center text-xs text-[#29252A]/60">
          DriveWay Rentals · VehicleRentalSystem.java
        </footer>
      </div>
    </MotionConfig>
  );
}
