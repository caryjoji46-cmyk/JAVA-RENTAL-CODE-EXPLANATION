import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NavPage } from '../types/learning';
import { JAVA_ASSET_PATH, JAVA_FILENAME } from '../data/javaSource';

interface NavbarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
}

const NAV_ITEMS: { id: NavPage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'overview', label: 'Project Overview' },
  { id: 'concepts', label: 'Java Concepts' },
  { id: 'explorer', label: 'Code Explorer' },
];

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: NavPage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C8B6A6]/60 bg-[#F8F3EB]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-4 sm:px-8">
        {/* Zone 1: Small single-line Brand title */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-editorial cursor-pointer whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[#29252A] transition-colors hover:text-[#923D50] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#923D50]"
        >
          DriveWay Rentals
        </button>

        {/* Zone 2: Four concise single-line navigation links with gliding underline */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#923D50] ${
                  isActive
                    ? 'text-[#923D50]'
                    : 'text-[#29252A]/75 hover:text-[#29252A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#923D50]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single utility action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={JAVA_ASSET_PATH}
            download={JAVA_FILENAME}
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border border-[#C8B6A6] bg-[#FFFEFC] px-3.5 py-1.5 text-xs font-medium text-[#29252A] transition-colors duration-200 hover:border-[#923D50] hover:text-[#923D50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#923D50]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Source (.java)
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#C8B6A6] bg-[#FFFEFC] text-[#29252A] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[#C8B6A6]/50 bg-[#FFFEFC] px-5 py-3 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between px-2 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#923D50] underline underline-offset-4'
                        : 'text-[#29252A]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <a
                href={JAVA_ASSET_PATH}
                download={JAVA_FILENAME}
                className="mt-2 flex min-h-[44px] items-center gap-2 border-t border-[#C8B6A6]/40 pt-2 px-2 text-sm font-medium text-[#29252A]"
              >
                <Download className="h-4 w-4 text-[#923D50]" aria-hidden="true" />
                Download VehicleRentalSystem.java
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
