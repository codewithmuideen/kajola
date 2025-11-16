'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import {
  Crown,
  Drum,
  Shield,
  Users,
  Sparkles,
  ChevronRight,
  Calendar,
  MapPin,
  HeartHandshake,
} from 'lucide-react';

/* -------------------------------------------------
   1. Sacred Ijesa background pattern
------------------------------------------------- */
const IjesaSacredPattern = () => (
  <div className="fixed inset-0 opacity-5 pointer-events-none overflow-hidden">
    <svg className="w-full h-full" viewBox="0 0 800 800">
      <defs>
        <pattern id="adire-weave" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M25,50 Q50,25 75,50" stroke="#7c2d12" strokeWidth="3" fill="none" />
          <path d="M20,30 Q40,10 60,30 T80,30" stroke="#92400e" strokeWidth="2" fill="none" />
          <circle cx="50" cy="50" r="10" fill="#fbbf24" opacity="0.4" />
        </pattern>

        <pattern id="gold-veins" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
          <path d="M0,100 Q50,70 100,100 T200,100" stroke="#f59e0b" strokeWidth="5" fill="none" opacity="0.8" />
          <path d="M40,40 Q80,20 120,60 T160,50" stroke="#d97706" strokeWidth="3" fill="none" opacity="0.6" />
        </pattern>

        <pattern id="ifa-grid" x="0" y="0" width="150" height="150" patternUnits="userSpaceOnUse">
          <circle cx="75" cy="75" r="40" fill="none" stroke="#1e293b" strokeWidth="1.5" opacity="0.3" />
          <path d="M75,35 L75,115 M35,75 L115,75" stroke="#1e293b" strokeWidth="1" opacity="0.3" />
          <circle cx="75" cy="75" r="5" fill="#dc2626" />
        </pattern>
      </defs>
      <rect width="800" height="800" fill="url(#adire-weave)" />
      <rect width="800" height="800" fill="url(#gold-veins)" />
      <rect width="800" height="800" fill="url(#ifa-grid)" />
    </svg>
  </div>
);

/* -------------------------------------------------
   2. Floating spirit orbs
------------------------------------------------- */
const FloatingOrbs = () => {
  const orbs = [
    { size: 'w-64 h-64', gradient: 'from-amber-400 to-orange-600', delay: 0 },
    { size: 'w-48 h-48', gradient: 'from-emerald-400 to-teal-600', delay: 2 },
    { size: 'w-72 h-72', gradient: 'from-yellow-300 to-amber-500', delay: 4 },
  ];

  return (
    <>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl opacity-20 ${orb.size} bg-gradient-to-br ${orb.gradient}`}
          animate={{ x: [0, 100, -50, 0], y: [0, -80, 60, 0] }}
          transition={{ duration: 20, repeat: Infinity, delay: orb.delay, ease: 'easeInOut' }}
          style={{ top: `${20 + i * 25}%`, left: `${10 + i * 30}%` }}
        />
      ))}
    </>
  );
};

/* -------------------------------------------------
   3. Card data – plain JS objects
------------------------------------------------- */
const overviewCards = [
  {
    id: 1,
    title: 'Monarchy',
    subtitle: 'Obokun Adimula Dynasty',
    excerpt:
      'From Oduduwa to HRM Oba Clement Adesuyi Haastrup — 39th Owa Obokun. A lineage of wisdom, brine, and unbreakable sovereignty.',
    icon: <Crown className="w-9 h-9" />,
    gradient: 'from-amber-500/30 to-orange-700/30',
    glow: 'from-amber-400 to-orange-600',
    badge: 'Royal Bloodline',
    stat: '39 Kings',
    statIcon: <Sparkles className="w-4 h-4" />,
  },
  {
    id: 2,
    title: 'Festivals',
    subtitle: 'Iwude Ogun & Agbeleku',
    excerpt:
      'Bata drums thunder, horses gallop, and the spirit of Ogun dances. Annual rites that bind generations in rhythm and reverence.',
    icon: <Drum className="w-9 h-9" />,
    gradient: 'from-emerald-500/30 to-teal-600/30',
    glow: 'from-emerald-400 to-teal-600',
    badge: 'Season of Joy',
    stat: 'Oct–Dec',
    statIcon: <Calendar className="w-4 h-4" />,
  },
  {
    id: 3,
    title: 'Chiefs & Titles',
    subtitle: 'Custodians of Ifá & Law',
    excerpt:
      'Odole-Owa, Iyalode, Asolo — titled elders who mediate, preserve lore, and guard the soul of Kajola-Ijesa.',
    icon: <Shield className="w-9 h-9" />,
    gradient: 'from-indigo-500/30 to-purple-700/30',
    glow: 'from-indigo-400 to-purple-600',
    badge: 'Guardians',
    stat: '17+ Titles',
    statIcon: <MapPin className="w-4 h-4" />,
  },
  {
    id: 4,
    title: 'Community',
    subtitle: 'Osomaalo Spirit',
    excerpt:
      'Agboluaje Foundation loans, Ebelola internships, and calls for power — progress rooted in unity, gold, and grit.',
    icon: <Users className="w-9 h-9" />,
    gradient: 'from-yellow-500/30 to-amber-700/30',
    glow: 'from-yellow-400 to-amber-600',
    badge: 'Unity in Action',
    stat: '12+ Projects',
    statIcon: <HeartHandshake className="w-4 h-4" />,
  },
];

/* -------------------------------------------------
   4. Main Component – Pure JS
------------------------------------------------- */
export default function KajolaIjesaQuickOverview() {
  const [hoveredId, setHoveredId] = useState(null); // ← no type annotation

  return (
    <>
      <IjesaSacredPattern />
      <FloatingOrbs />

      <section className="relative min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 dark:from-slate-950 dark:via-amber-950 dark:to-orange-950 py-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-amber-600 via-orange-700 to-red-700 bg-clip-text text-transparent">
              KAJOLA‑IJESA
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-amber-800 dark:text-amber-300 font-medium">
              Where Gold Meets Spirit — <span className="italic">Osomaalo</span>
            </p>
            <div className="mt-6 flex justify-center gap-2 flex-wrap">
              <span className="px-4 py-1 bg-amber-600/20 rounded-full text-sm text-amber-900 dark:text-amber-200">
                Atakumosa West, Osun State
              </span>
              <span className="px-4 py-1 bg-orange-600/20 rounded-full text-sm text-orange-900 dark:text-orange-200">
                7.92°N, 4.42°E
              </span>
            </div>
          </motion.div>

          {/* Cards */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {overviewCards.map((card, idx) => (
              <Tilt
                key={card.id}
                tiltMaxAngleX={12}
                tiltMaxAngleY={12}
                perspective={1000}
                scale={1.06}
                transitionSpeed={2000}
                className="h-full"
              >
                <motion.article
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15, duration: 0.7 }}
                  onMouseEnter={() => setHoveredId(card.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="relative group overflow-hidden backdrop-blur-2xl"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${card.glow} opacity-0 group-hover:opacity-40 transition-opacity duration-700 blur-3xl`}
                  />

                  <div className="absolute inset-0 opacity-5">
                    <div className={`w-full h-full bg-gradient-to-br ${card.gradient}`} />
                  </div>

                  <div className="relative p-7 flex flex-col h-full">
                    <div className="absolute top-5 right-5">
                      <span className="px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-orange-700 rounded-full shadow-lg backdrop-blur-sm">
                        {card.badge}
                      </span>
                    </div>

                    <motion.div
                      animate={hoveredId === card.id ? { rotate: [0, -10, 10, 0], scale: 1.2 } : {}}
                      transition={{ duration: 0.6 }}
                      className="text-amber-700 dark:text-amber-400 mb-5"
                    >
                      {card.icon}
                    </motion.div>

                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{card.title}</h3>
                    <p className="mt-1 text-sm text-amber-700 dark:text-amber-300 font-semibold">
                      {card.subtitle}
                    </p>

                    <p className="mt-4 text-sm text-gray-700 dark:text-gray-300 flex-grow leading-relaxed">
                      {card.excerpt}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-amber-800 dark:text-amber-300">
                      {card.statIcon}
                      <span className="text-sm font-bold">{card.stat}</span>
                    </div>

                    <motion.div
                      className="mt-6 flex items-center justify-between text-amber-700 dark:text-amber-400"
                      whileHover={{ x: 6 }}
                    >
                      <span className="text-sm font-semibold">Discover</span>
                      <ChevronRight className="w-5 h-5" />
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {hoveredId === card.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 p-px"
                        style={{
                          mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                          maskComposite: 'exclude',
                        }}
                      />
                    )}
                  </AnimatePresence>
                </motion.article>
              </Tilt>
            ))}
          </div>

          {/* Footer – Tight to Cards */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 text-center"
          >
            {/* <p className="text-lg text-amber-800 dark:text-amber-300 italic font-medium">
              “We fetch brine from the sea, and the world calls us{' '}
              <span className="font-bold text-orange-700">Omo Obokun</span>.”
            </p>
            <p className="mt-3 text-sm text-amber-600 dark:text-amber-400">
              Visit during Iwude Ogun • Trace gold in Iperindo • Live the legacy.
            </p> */}
          </motion.div>
        </div>
      </section>
    </>
  );
}