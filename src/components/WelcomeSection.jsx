'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Sparkles, Crown, Heart, Users, Mountain, Sun } from 'lucide-react';

// Floating particle background
const FloatingParticles = () => {
  const particles = Array.from({ length: 30 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-amber-400 rounded-full opacity-60"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [null, -100],
            x: [null, Math.random() * 100 - 50],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: 'linear',
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
};

// Royal Crest
const RoyalCrest = () => (
  <motion.svg
    width="120"
    height="140"
    viewBox="0 0 120 140"
    className="drop-shadow-2xl"
    initial={{ scale: 0, rotate: -180 }}
    animate={{ scale: 1, rotate: 0 }}
    transition={{ duration: 1.2, type: 'spring', stiffness: 100 }}
  >
    <defs>
      <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fbbf24" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <motion.path
      d="M60 20 L75 45 L100 50 L80 70 L85 95 L60 82 L35 95 L40 70 L20 50 L45 45 Z"
      fill="url(#crestGold)"
      filter="url(#glow)"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2, ease: 'easeInOut' }}
    />
    <motion.circle
      cx="60"
      cy="55"
      r="15"
      fill="#451a03"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.5, type: 'spring' }}
    />
    <motion.text
      x="60"
      y="60"
      textAnchor="middle"
      className="fill-amber-200 text-xs font-bold"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
    >
      K
    </motion.text>
  </motion.svg>
);

export default function WelcomeSection() {
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  useEffect(() => {
    setHasEntered(true);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-amber-950 via-amber-900 to-black text-white"
    >
      {/* Animated Background */}
      <motion.div style={{ y: smoothY, opacity }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-amber-950/50" />
      </motion.div>

      <FloatingParticles />

      {/* Hero Content */}
      <motion.div
        style={{ scale }}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 md:px-8"
      >
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={hasEntered ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, type: 'spring', stiffness: 80 }}
          className="mb-8"
        >
          <RoyalCrest />
        </motion.div>

        <div className="text-center">
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={hasEntered ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-2xl md:text-3xl font-bold text-amber-300 mb-2 tracking-widest"
          >
            <TypeAnimation
              sequence={['Welcome Home', 2000, 'Annual Odun Obokun Kajola-Ijesa', 2000, 'E Kaabo Si Ile, Se Daada Le De?', 2000]}
              wrapper="span"
              repeat={Infinity}
            />
          </motion.h2>

          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter"
            style={{
              textShadow: `0 0 20px rgba(251,191,36,0.5), 0 0 40px rgba(251,191,36,0.3), 3px 3px 0 #451a03, 6px 6px 0 #451a03`,
            }}
            initial={{ y: 50, opacity: 0 }}
            animate={hasEntered ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 1, type: 'spring', stiffness: 100 }}
          >
            <span className="inline-block bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
              KAJOLA
            </span>{' '}
            <span className="inline-block bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 bg-clip-text text-transparent">
              IJESA
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={hasEntered ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="mt-4 text-xl md:text-2xl font-medium text-amber-200 max-w-3xl mx-auto"
          >
            Land of Valor, Virtue & Royal Legacy
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
