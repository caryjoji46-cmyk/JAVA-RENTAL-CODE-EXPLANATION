import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { NavPage } from '../types/learning';
import { EditorialVehiclePlate } from '../components/PastelIllustrations';

interface HomePageProps {
  onNavigate: (page: NavPage) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
      {/* Asymmetric Editorial Hero */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="lg:col-span-5"
        >
          <h1
            className="font-editorial text-4xl font-bold leading-[1.08] tracking-tight text-[#29252A] sm:text-5xl lg:text-[3.5rem]"
            style={{ textWrap: 'balance' }}
          >
            DriveWay Rentals
          </h1>

          <p className="mt-5 mb-2 text-base leading-[1.75] text-[#29252A]/85 sm:text-lg">
            A calm guide to understanding how this Java vehicle rental system is structured—from abstract classes and enums to file serialization across all 851 lines of{' '}
            <code className="bg-[#DCD7EA]/60 px-1.5 py-0.5 font-mono text-sm text-[#29252A]">
              VehicleRentalSystem.java
            </code>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('concepts')}
              className="group inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-[#923D50] px-6 py-3 text-sm font-medium text-[#FFFEFC] transition-colors duration-200 hover:bg-[#7A3142] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#923D50]"
            >
              <span>Explore Java Concepts</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('explorer')}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border border-[#C8B6A6] bg-[#FFFEFC] px-6 py-3 text-sm font-medium text-[#29252A] transition-colors duration-200 hover:border-[#923D50] hover:text-[#923D50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#923D50]"
            >
              Explore Source Code
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="lg:col-span-7"
        >
          <EditorialVehiclePlate />
        </motion.div>
      </section>

      {/* Editorial Reading Index — Asymmetric Split, No Numbered Boxes or Card Grid */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: EASE }}
        aria-label="Learning sections"
        className="mt-16 border-t border-[#C8B6A6]/70 pt-10 lg:mt-20 lg:pt-12"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-editorial text-2xl font-bold text-[#29252A] sm:text-3xl">
              What You Can Explore
            </h2>
            <p className="mt-2.5 mb-2 text-sm leading-[1.75] text-[#29252A]/75">
              Three focused sections built directly around the source code of DriveWay Rentals.
            </p>
          </div>

          <div className="divide-y divide-[#C8B6A6]/55 border-y border-[#C8B6A6]/55 lg:col-span-8">
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:bg-[#FFFEFC]/60 px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#923D50]"
            >
              <div>
                <h3 className="font-editorial text-xl font-bold text-[#29252A] transition-colors group-hover:text-[#923D50]">
                  Project Overview
                </h3>
                <p className="mt-1.5 mb-0.5 text-sm leading-[1.75] text-[#29252A]/75">
                  Customer and admin roles, booking and return workflows, class relationships, and disk storage.
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#923D50] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('concepts')}
              className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:bg-[#FFFEFC]/60 px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#923D50]"
            >
              <div>
                <h3 className="font-editorial text-xl font-bold text-[#29252A] transition-colors group-hover:text-[#923D50]">
                  Java Concepts
                </h3>
                <p className="mt-1.5 mb-0.5 text-sm leading-[1.75] text-[#29252A]/75">
                  Clear explanations of classes, inheritance, polymorphism, enums, collections, and serialization in real code.
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#923D50] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('explorer')}
              className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:bg-[#FFFEFC]/60 px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#923D50]"
            >
              <div>
                <h3 className="font-editorial text-xl font-bold text-[#29252A] transition-colors group-hover:text-[#923D50]">
                  Code Explorer
                </h3>
                <p className="mt-1.5 mb-0.5 text-sm leading-[1.75] text-[#29252A]/75">
                  Read every line of VehicleRentalSystem.java inside a dark editor with class and method notes beside it.
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#923D50] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </motion.section>
    </main>
  );
};
