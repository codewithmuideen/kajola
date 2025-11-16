'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Utility to merge classes (replaces "@/lib/utils")
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// ----- Animated Gold + Adire Background Pattern -----
const AdireGoldPattern = ({ className }) => (
  <svg className={cn("absolute inset-0 w-full h-full opacity-20", className)} viewBox="0 0 200 200">
    <defs>
      <pattern id="adire" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M10,20 Q20,10 30,20 T50,20" stroke="#4a2e1a" strokeWidth="2" fill="none" />
        <circle cx="20" cy="20" r="3" fill="#d4af37" />
      </pattern>

      <pattern id="gold-vein" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
        <path d="M0,50 Q25,30 50,50 T100,50" stroke="#d4af37" strokeWidth="3" fill="none" opacity="0.6" />
        <path d="M20,20 Q40,10 60,30 T80,25" stroke="#d4af37" strokeWidth="2" fill="none" opacity="0.4" />
      </pattern>
    </defs>

    <rect width="200" height="200" fill="url(#adire)" />
    <rect width="200" height="200" fill="url(#gold-vein)" />
  </svg>
);

// ----- Soft Gold Holographic Glow Wrapper -----
const HolographicGlow = ({ children }) => (
  <motion.div
    className="relative"
    whileHover={{ scale: 1.02 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-yellow-600 to-orange-700 blur-xl opacity-30 -z-10" />
    {children}
  </motion.div>
);

// ----- INDIVIDUAL OVERVIEW CARD -----
const OverviewCard = ({ title, subtitle, content, visualEssence, badge, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <HolographicGlow>
        <div className="relative overflow-hidden border border-amber-700/40 rounded-2xl shadow-2xl bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 backdrop-blur-md p-6">
          <AdireGoldPattern />

          {/* HEADER */}
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-2">
              <h2 className="text-2xl font-bold text-amber-900">{title}</h2>

              {badge && (
                <span className="px-3 py-1 text-sm rounded-xl bg-gradient-to-r from-amber-600 to-orange-700 text-white shadow">
                  {badge}
                </span>
              )}
            </div>

            <p className="text-amber-800 italic mb-4 font-medium">{subtitle}</p>
          </div>

          {/* CONTENT */}
          <div className="relative z-10 space-y-4">
            <p className="text-amber-900 leading-relaxed text-justify">{content}</p>

            <div className="h-[1px] bg-amber-700/20 my-2"></div>

            <div className="flex gap-2">
              <span className="font-semibold text-amber-700">Visual Essence:</span>
              <p className="text-sm italic text-amber-800">{visualEssence}</p>
            </div>
          </div>

          {/* Hover overlay */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.25 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-gradient-to-t from-amber-900/30 to-transparent pointer-events-none"
              />
            )}
          </AnimatePresence>
        </div>
      </HolographicGlow>
    </motion.div>
  );
};

// ----- MAIN EXPORT COMPONENT -----
export default function QuickOverviewCards() {
  const cards = [
    {
      title: "Heritage Mosaic",
      subtitle: "A Legacy Etched in Gold and Myth",
      content:
        "Kajola-Ijesa carries the legendary Ijesa origin story from Ile-Ife—rooted in migration, healing waters, and warrior resilience. Its lands bear deep ancestral footprints and Nigeria's richest gold belt in nearby Iperindo.",
      visualEssence:
        "Shimmering pathways of molten gold form migrating silhouettes walking from Ife under ancient drum rhythms.",
      badge: "Origin",
    },
    {
      title: "Tradition Tapestry",
      subtitle: "Threads of Ritual and Rhythm",
      content:
        "From Iwude Ogun processions to ancestral drum ceremonies and age-grade rites, the town breathes the cultural pulse of Ijesaland—marked by unity, rhythm, and sacred symbolism.",
      visualEssence:
        "Indigo adire threads weave holographic dancers whose steps generate glowing patterns.",
      badge: "Culture",
    },
    {
      title: "Monarchy Mandala",
      subtitle: "Crowns of Counsel and Continuity",
      content:
        "Ruled under the supreme Owa Obokun Adimula, Kajola-Ijesa aligns with a royalty anchored in divine heritage, oracle wisdom, and modern communal leadership.",
      visualEssence:
        "Radiant beaded crowns orbit around an obsidian throne, lines of light tracing royal genealogy.",
      badge: "Royalty",
    },
  ];

  return (
    <div className="py-16 px-4 bg-gradient-to-b from-amber-100 via-yellow-50 to-orange-100">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <h1 className="text-5xl font-bold text-amber-900 tracking-tight">Quick Overview</h1>
        <p className="mt-3 text-lg text-amber-800">
          A premium snapshot of Kajola-Ijesa’s heritage, culture, and monarchy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <OverviewCard key={index} {...card} index={index} />
        ))}
      </div>

      <p className="text-center mt-14 text-amber-800 italic text-lg">
        More categories coming soon — Festivals, Chiefs, Community, Royal lineage & more.
      </p>
    </div>
  );
}
