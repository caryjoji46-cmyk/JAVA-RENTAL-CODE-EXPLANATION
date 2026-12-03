import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { NavPage } from '../types/learning';

interface ProjectOverviewPageProps {
  onNavigate: (page: NavPage) => void;
  onJumpToLine: (line: number) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export const ProjectOverviewPage: React.FC<ProjectOverviewPageProps> = ({
  onNavigate,
  onJumpToLine,
}) => {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
      {/* Masthead */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="border-b border-[#C8B6A6]/70 pb-8"
      >
        <p className="font-mono text-xs text-[#923D50]">
          VehicleRentalSystem.java · 851 lines · Java 8
        </p>
        <h1 className="font-editorial mt-2.5 text-4xl font-bold tracking-tight text-[#29252A] sm:text-5xl">
          Project Overview
        </h1>
        <p className="mt-4 mb-2 max-w-2xl text-base leading-[1.75] text-[#29252A]/80 sm:text-lg">
          DriveWay Rentals is a terminal-based vehicle rental management system written in standard Java. It manages cars and bikes, handles bookings and returns with 5% tax, and saves all records locally.
        </p>
      </motion.header>

      {/* Purpose & Structure (Open Editorial Columns, No Cards) */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12"
      >
        <div className="lg:col-span-6">
          <h2 className="font-editorial text-2xl font-bold text-[#29252A]">
            Project Purpose
          </h2>
          <p className="mt-3 mb-3 text-sm leading-[1.75] text-[#29252A]/85 sm:text-base">
            The program models a complete rental counter inside a single Java file. Customers search vehicles by category or daily budget, compare models side by side, preview costs before booking, and return vehicles with a 1–5 star rating. Administrators keep inventory accurate, send units to maintenance, review statistics, and record counter payments.
          </p>
        </div>

        <div className="lg:col-span-6 lg:border-l lg:border-[#C8B6A6]/55 lg:pl-10">
          <h2 className="font-editorial text-2xl font-bold text-[#29252A]">
            Actual Java Architecture
          </h2>
          <p className="mt-3 mb-3 text-sm leading-[1.75] text-[#29252A]/85 sm:text-base">
            Everything compiles inside one public class,{' '}
            <code className="font-mono text-xs text-[#923D50]">VehicleRentalSystem</code>, using static nested domain classes and enums. There is no external SQL database, web server, or online payment gateway—payments are recorded manually at the counter, and data persists locally in{' '}
            <code className="font-mono text-xs text-[#923D50]">rental_data.ser</code>. This website serves as a study guide for that source file rather than an in-browser Java terminal.
          </p>
        </div>
      </motion.section>

      {/* Customer & Administrator Roles (Clean Hairline Split, No Cards) */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="mt-14 border-t border-[#C8B6A6]/70 pt-12"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:divide-x md:divide-[#C8B6A6]/55">
          <div className="md:pr-8">
            <p className="font-mono text-xs text-[#923D50]">Lines 202–491</p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#29252A]">
              Customer Portal
            </h2>
            <ul className="mt-4 space-y-3 text-[15px] leading-[1.75] text-[#29252A]/85">
              <li>Browse available vehicles by category (Car, Bike, All) and daily budget limit.</li>
              <li>See closest alternatives above budget when no vehicles match.</li>
              <li>Compare any two vehicles side by side in a table.</li>
              <li>Preview dates, base rent, and 5% tax before confirming a booking.</li>
              <li>Look up bookings or return vehicles using a 10-digit phone number.</li>
              <li>Leave a 1–5 star rating and optional comment after returning.</li>
            </ul>
          </div>

          <div className="md:pl-10">
            <p className="font-mono text-xs text-[#923D50]">Lines 502–662</p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#29252A]">
              Administrator Portal
            </h2>
            <ul className="mt-4 space-y-3 text-[15px] leading-[1.75] text-[#29252A]/85">
              <li>Pass a simple hardcoded demonstration login check (classroom demo only, not secure production authentication).</li>
              <li>See live fleet counts, active rentals, and collected or pending counter payments.</li>
              <li>Add new Cars or Bikes, edit vehicle details, or remove inactive vehicles.</li>
              <li>Mark unrented vehicles as Available, Under Maintenance, or Unavailable.</li>
              <li>View rental history, customer bookings, feedback ratings, and statistics.</li>
              <li>Manually record counter payments (Cash, UPI, or Card) after a vehicle is returned.</li>
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Booking and Rental Workflow (Clean Connected Timeline) */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="mt-14 border-t border-[#C8B6A6]/70 pt-12"
      >
        <h2 className="font-editorial text-2xl font-bold text-[#29252A]">
          Booking & Rental Workflow
        </h2>
        <p className="mt-2 mb-2 text-sm leading-[1.75] text-[#29252A]/75">
          Select any stage to jump straight to that method in the source code.
        </p>

        <div className="mt-7 grid grid-cols-1 divide-y divide-[#C8B6A6]/55 border-y border-[#C8B6A6]/55 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {[
            {
              stage: 'Startup & Seed',
              line: 102,
              text: 'main() restores rental_data.ser and seeds 10 Cars + 10 Bikes if missing.',
            },
            {
              stage: 'Browse & Budget',
              line: 239,
              text: 'exploreAndRent() sorts matching vehicles lowest daily rate first.',
            },
            {
              stage: 'Preview & Book',
              line: 426,
              text: 'bookingFlow() previews 5% tax, creates Rental, and marks Vehicle RENTED.',
            },
            {
              stage: 'Return & Rate',
              line: 473,
              text: 'processReturn() flips Rental to RETURNED, Vehicle to AVAILABLE, and saves rating.',
            },
            {
              stage: 'Counter Payment',
              line: 649,
              text: 'collectPayment() records Cash, UPI, or Card payment and prints the receipt.',
            },
          ].map((step) => (
            <button
              key={step.stage}
              type="button"
              onClick={() => onJumpToLine(step.line)}
              className="group cursor-pointer p-4 text-left transition-colors hover:bg-[#FFFEFC]"
            >
              <p className="font-editorial text-base font-bold text-[#29252A] group-hover:text-[#923D50]">
                {step.stage}
              </p>
              <p className="mt-1.5 text-xs leading-[1.75] text-[#29252A]/75">
                {step.text}
              </p>
              <p className="mt-3 font-mono text-[11px] text-[#923D50]">
                Line {step.line} →
              </p>
            </button>
          ))}
        </div>
      </motion.section>

      {/* Class Relationships */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="mt-14 border-t border-[#C8B6A6]/70 pt-12"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[#29252A]">
              Class Relationships
            </h2>
            <p className="mt-1.5 mb-1 text-sm leading-[1.75] text-[#29252A]/75">
              Click any class or enum to inspect its code inside Code Explorer.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('concepts')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#923D50] hover:underline"
          >
            Read OOP concepts
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 border border-[#C8B6A6]/70 bg-[#FFFEFC] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Controller -> SystemData */}
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => onJumpToLine(10)}
                className="w-full cursor-pointer border border-[#923D50]/50 bg-[#E8D2D5]/25 p-4 text-left transition-colors hover:border-[#923D50]"
              >
                <p className="font-mono text-[11px] text-[#923D50]">Public Class · Line 10</p>
                <p className="font-editorial mt-1 text-lg font-bold text-[#29252A]">
                  VehicleRentalSystem
                </p>
                <p className="mt-1 text-xs text-[#29252A]/75">
                  Controller for menus, search, 5% tax constant, file save/load, and validation.
                </p>
              </button>

              <p className="text-center font-mono text-xs text-[#29252A]/55">
                holds static SystemData ↓
              </p>

              <button
                type="button"
                onClick={() => onJumpToLine(92)}
                className="w-full cursor-pointer border border-[#C8B6A6] bg-[#DCD7EA]/35 p-4 text-left transition-colors hover:border-[#923D50]"
              >
                <p className="font-mono text-[11px] text-[#923D50]">Serializable Root · Line 92</p>
                <p className="font-editorial mt-1 text-lg font-bold text-[#29252A]">
                  SystemData
                </p>
                <p className="mt-1 text-xs text-[#29252A]/75">
                  Holds 5 ArrayLists (vehicles, customers, rentals, payments, feedback) and 5 ID counters.
                </p>
              </button>
            </div>

            {/* Abstract Vehicle -> Car / Bike */}
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => onJumpToLine(24)}
                className="w-full cursor-pointer border border-[#C8B6A6] bg-[#F8F3EB] p-4 text-left transition-colors hover:border-[#923D50]"
              >
                <p className="font-mono text-[11px] text-[#923D50]">Abstract Parent · Line 24</p>
                <p className="font-editorial mt-1 text-lg font-bold text-[#29252A]">
                  abstract class Vehicle
                </p>
                <p className="mt-1 text-xs text-[#29252A]/75">
                  Shared id, model, dailyRate, status, active, and calculateRent().
                </p>
              </button>

              <p className="text-center font-mono text-xs text-[#29252A]/55">
                inherited via extends ↓
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <button
                  type="button"
                  onClick={() => onJumpToLine(40)}
                  className="cursor-pointer border border-[#C8B6A6] bg-[#FFFEFC] p-3.5 text-left transition-colors hover:border-[#923D50]"
                >
                  <p className="font-mono text-[11px] text-[#923D50]">Line 40 · extends Vehicle</p>
                  <p className="font-editorial mt-0.5 text-base font-bold text-[#29252A]">Car</p>
                  <p className="mt-0.5 text-xs text-[#29252A]/75">Adds <code className="font-mono">int seats</code></p>
                </button>

                <button
                  type="button"
                  onClick={() => onJumpToLine(50)}
                  className="cursor-pointer border border-[#C8B6A6] bg-[#FFFEFC] p-3.5 text-left transition-colors hover:border-[#923D50]"
                >
                  <p className="font-mono text-[11px] text-[#923D50]">Line 50 · extends Vehicle</p>
                  <p className="font-editorial mt-0.5 text-base font-bold text-[#29252A]">Bike</p>
                  <p className="mt-0.5 text-xs text-[#29252A]/75">Adds <code className="font-mono">int engineCC</code></p>
                </button>
              </div>
            </div>

            {/* Transaction Records & Enums */}
            <div className="divide-y divide-[#C8B6A6]/50 border border-[#C8B6A6]/70">
              {[
                { name: 'Customer', line: 60, note: 'id, name, phone, email' },
                { name: 'Rental', line: 65, note: 'Links Customer + Vehicle, calculates 5% tax' },
                { name: 'Payment', line: 77, note: 'Counter payment linked by rentalId' },
                { name: 'Feedback', line: 84, note: '1–5 rating and optional comment' },
                {
                  name: '4 Domain Enums',
                  line: 19,
                  note: 'VehicleCategory · VehicleStatus · RentalStatus · PaymentMethod',
                },
              ].map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => onJumpToLine(item.line)}
                  className="flex w-full cursor-pointer items-start justify-between gap-3 p-3.5 text-left transition-colors hover:bg-[#F8F3EB]"
                >
                  <div>
                    <p className="font-editorial text-base font-bold text-[#29252A]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#29252A]/75">{item.note}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[#923D50] tabular-nums">
                    Line {item.line}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Data Storage & Seeded Fleet */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="mt-14 border-t border-[#C8B6A6]/70 pt-12"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-editorial text-2xl font-bold text-[#29252A]">
              Data Storage
            </h2>
            <p className="mt-2 mb-2 text-sm leading-[1.75] text-[#29252A]/75">
              How DriveWay Rentals saves and restores state without a database server.
            </p>
          </div>

          <div className="space-y-5 text-sm leading-[1.75] text-[#29252A]/85 lg:col-span-8">
            <p className="mb-2">
              <strong className="font-semibold text-[#29252A]">Serialization to rental_data.ser:</strong>{' '}
              Because <code className="font-mono text-xs text-[#923D50]">SystemData</code> and all nested models implement <code className="font-mono text-xs">Serializable</code>, <code className="font-mono text-xs">saveData()</code> writes the entire object graph to a temporary file (<code className="font-mono text-xs">rental_data.ser.tmp</code>) and moves it over <code className="font-mono text-xs">rental_data.ser</code> using Java NIO <code className="font-mono text-xs">Files.move(..., ATOMIC_MOVE)</code>.
            </p>
            <p className="mb-2">
              <strong className="font-semibold text-[#29252A]">First-run seeding & demo limitations:</strong>{' '}
              On startup, <code className="font-mono text-xs">loadData()</code> restores saved data—or renames an unreadable file to <code className="font-mono text-xs">.corrupt.&lt;timestamp&gt;</code> instead of deleting it. <code className="font-mono text-xs">seedIfEmpty()</code> ensures 20 demo vehicles (<code className="font-mono text-xs">CAR101</code>–<code className="font-mono text-xs">CAR110</code> and <code className="font-mono text-xs">BIKE101</code>–<code className="font-mono text-xs">BIKE110</code>) are available. Note that serialized <code className="font-mono text-xs">.ser</code> files and hardcoded admin constants in <code className="font-mono text-xs">VehicleRentalSystem.java</code> are suitable for an introductory Java project, whereas a production system would require hashed user authentication, a database, and encrypted storage.
            </p>
          </div>
        </div>
      </motion.section>
    </main>
  );
};
